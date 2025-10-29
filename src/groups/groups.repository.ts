import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Group } from './group.entity';
import { IGroupsRepository } from './interfaces/groups-repository.interface';

@Injectable()
export class GroupsRepository implements IGroupsRepository {
  constructor(
    @InjectRepository(Group)
    private readonly typeOrmRepository: Repository<Group>,
  ) {}

  async findAndCount(options: {
    take: number;
    skip?: number;
    cursor?: number;
    order: { id: 'ASC' | 'DESC' };
    includeTotal?: boolean;
    select?: (keyof Group)[];
  }): Promise<[Group[], number | null]> {
    const { take, skip, cursor, order, includeTotal = false, select } = options; // Default to false for performance

    // Build optimized query builder
    const queryBuilder = this.typeOrmRepository.createQueryBuilder('group');

    // Select only needed columns for better performance (reduces data transfer)
    if (select && select.length > 0) {
      queryBuilder.select(select.map(col => `group.${col}`));
    }

    // Cursor-based pagination (keyset pagination) - MUCH faster than OFFSET
    // This is critical for big data: OFFSET becomes exponentially slower as offset increases
    // Cursor pagination: WHERE id > cursor (or < for DESC) uses index efficiently
    if (cursor !== undefined) {
      if (order.id === 'ASC') {
        queryBuilder.where('group.id > :cursor', { cursor });
      } else {
        queryBuilder.where('group.id < :cursor', { cursor });
      }
    } else if (skip !== undefined) {
      // Fallback to offset-based pagination (backward compatibility)
      // Note: OFFSET is slow on large datasets, but we keep it for compatibility
      queryBuilder.skip(skip);
    }

    // Apply ordering and limit
    queryBuilder
      .orderBy('group.id', order.id)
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

  async updateStatus(groupId: number, status: string): Promise<void> {
    await this.typeOrmRepository.update(groupId, { status });
  }
}
