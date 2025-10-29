import { Injectable } from '@nestjs/common';
import { InjectRepository, InjectDataSource } from '@nestjs/typeorm';
import { Repository, In, DataSource } from 'typeorm';
import { User, UserStatus } from './user.entity';
import { IUsersRepository } from './interfaces/users-repository.interface';

@Injectable()
export class UsersRepository implements IUsersRepository {
  constructor(
    @InjectRepository(User)
    private readonly typeOrmRepository: Repository<User>,
    @InjectDataSource()
    private readonly dataSource: DataSource,
  ) {}

  async findAndCount(options: {
    take: number;
    skip?: number;
    cursor?: number;
    order: { id: 'ASC' | 'DESC' };
    includeTotal?: boolean;
    select?: (keyof User)[];
  }): Promise<[User[], number | null]> {
    const { take, skip, cursor, order, includeTotal = false, select } = options; // Default to false for performance

    // Build optimized query builder
    const queryBuilder = this.typeOrmRepository.createQueryBuilder('user');

    // Select only needed columns for better performance (reduces data transfer)
    if (select && select.length > 0) {
      queryBuilder.select(select.map(col => `user.${col}`));
    }

    // Cursor-based pagination (keyset pagination) - MUCH faster than OFFSET
    // This is critical for big data: OFFSET becomes exponentially slower as offset increases
    // Cursor pagination: WHERE id > cursor (or < for DESC) uses index efficiently
    if (cursor !== undefined) {
      if (order.id === 'ASC') {
        queryBuilder.where('user.id > :cursor', { cursor });
      } else {
        queryBuilder.where('user.id < :cursor', { cursor });
      }
    } else if (skip !== undefined) {
      // Fallback to offset-based pagination (backward compatibility)
      // Note: OFFSET is slow on large datasets, but we keep it for compatibility
      queryBuilder.skip(skip);
    }

    // Apply ordering and limit
    queryBuilder
      .orderBy('user.id', order.id)
      .take(take);

    // Execute data query first (always needed)
    const data = await queryBuilder.getMany();

    // Only run COUNT if explicitly requested (expensive operation on large tables)
    // For UI pagination, you often don't need exact count - just show "Load more"
    // COUNT(*) on large tables can lock tables and be very slow
    const total = includeTotal
      ? await this.typeOrmRepository.count().catch(() => {
          // Fail gracefully if COUNT is too slow - return null to indicate count unavailable
          // This allows the API to still function even when table is too large to count
          return null;
        })
      : null;

    return [data, total];
  }

  async updateStatuses(updates: Array<{ userId: number; status: UserStatus }>): Promise<number> {
    // Use transaction to ensure all-or-nothing: if any user fails, all updates are rolled back
    return await this.dataSource.transaction(async (transactionalEntityManager) => {
      if (updates.length === 0) {
        return 0;
      }

      const userIds = updates.map((u) => u.userId);

      // Optimized: Use a single query to validate existence and update in one operation
      // This reduces round trips and is more efficient at scale
      const caseStatements = updates
        .map(() => `WHEN ? THEN ?`)
        .join(' ');

      const params: (number | string)[] = [];
      updates.forEach((update) => {
        params.push(update.userId, update.status);
      });
      params.push(...userIds);

      // Single query: Update only existing users, checking existence via WHERE IN
      // MySQL will only update rows that exist and match
      const query = `
        UPDATE users 
        SET status = CASE id ${caseStatements} END
        WHERE id IN (${userIds.map(() => '?').join(',')})
      `;

      const result = await transactionalEntityManager.query(query, params);
      
      // Verify all updates were successful (affected rows should match number of updates)
      // If affectedRows < updates.length, some users don't exist
      const affectedRows = result.affectedRows || 0;
      if (affectedRows !== updates.length) {
        // Optimized: Only query missing users if update failed (performance: query only on error path)
        // Use a single optimized query with indexed lookup
        const existingUsers = await transactionalEntityManager
          .createQueryBuilder(User, 'user')
          .select('user.id', 'id')
          .where('user.id IN (:...userIds)', { userIds })
          .getRawMany();
        
        const existingUserIds = new Set(existingUsers.map((u: any) => u.id));
        const missingUserIds = userIds.filter((id) => !existingUserIds.has(id));
        
        throw new Error(`Users with IDs [${missingUserIds.join(', ')}] do not exist`);
      }

      return affectedRows;
    });
  }
}
