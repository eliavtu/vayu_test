import { Injectable, Inject, BadRequestException } from '@nestjs/common';
import { IUsersService, PaginatedUsersResult, UpdateUsersStatusResult } from './interfaces/users-service.interface';
import { IUsersRepository } from './interfaces/users-repository.interface';
import { User, UserStatus } from './user.entity';
import { USERS_REPOSITORY_TOKEN } from './users.tokens';

@Injectable()
export class UsersService implements IUsersService {
  constructor(
    @Inject(USERS_REPOSITORY_TOKEN)
    private readonly usersRepository: IUsersRepository,
  ) {}

  async findAll(
    limit: number = 10,
    offset?: number,
    options?: {
      cursor?: number;
      includeTotal?: boolean;
    },
  ): Promise<PaginatedUsersResult> {
    const includeTotal = options?.includeTotal ?? false; // Default to false for performance
    
    // Prefer cursor-based pagination when cursor is provided (much faster)
    // Otherwise fall back to offset-based for backward compatibility
    const [data, total] = await this.usersRepository.findAndCount({
      take: limit,
      ...(options?.cursor !== undefined
        ? { cursor: options.cursor }
        : { skip: offset ?? 0 }),
      order: {
        id: 'ASC',
      },
      includeTotal,
      // Only select needed columns to reduce data transfer
      // Note: Column names from entity (camelCase) will be mapped to DB columns (snake_case)
      select: ['id', 'name', 'email', 'status', 'createdAt'] as Array<keyof User>,
    });

    // Determine next cursor and hasMore for pagination
    let nextCursor: number | undefined;
    let hasMore: boolean | undefined;

    if (data.length > 0) {
      const lastItem = data[data.length - 1];
      
      // Always provide nextCursor if we have data (useful for future pagination)
      nextCursor = lastItem.id;
      
      // Determine hasMore
      if (options?.cursor !== undefined) {
        // Cursor-based: if we got full page size, there might be more
        hasMore = data.length === limit;
      } else if (offset !== undefined) {
        // Offset-based: calculate hasMore from total if available
        if (total !== null) {
          hasMore = offset + data.length < total;
        } else {
          // If total not available, assume more if we got full page
          hasMore = data.length === limit;
        }
      } else {
        // Default (no offset, no cursor): assume more if full page
        hasMore = data.length === limit;
      }
    }

    return {
      data,
      total,
      limit,
      ...(offset !== undefined && { offset }),
      ...(nextCursor !== undefined && { nextCursor }),
      ...(hasMore !== undefined && { hasMore }),
    };
  }

  async updateUsersStatuses(updates: Array<{ userId: number; status: UserStatus }>): Promise<UpdateUsersStatusResult> {
    try {
      const updatedCount = await this.usersRepository.updateStatuses(updates);
      return { updatedCount };
    } catch (error) {
      // If transaction fails, throw BadRequestException with clear error message
      // All updates were rolled back due to transaction
      const message = error instanceof Error ? error.message : 'Failed to update user statuses. All updates were rolled back.';
      throw new BadRequestException(message);
    }
  }
}