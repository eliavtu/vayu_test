import { Injectable, Inject } from '@nestjs/common';
import { IGroupsService, PaginatedGroupsResult } from './interfaces/groups-service.interface';
import { IGroupsRepository } from './interfaces/groups-repository.interface';
import { Group } from './group.entity';
import { GROUPS_REPOSITORY_TOKEN } from './groups.tokens';

@Injectable()
export class GroupsService implements IGroupsService {
  constructor(
    @Inject(GROUPS_REPOSITORY_TOKEN)
    private readonly groupsRepository: IGroupsRepository,
  ) {}

  async findAll(
    limit: number = 10,
    offset?: number,
    options?: {
      cursor?: number;
      includeTotal?: boolean;
    },
  ): Promise<PaginatedGroupsResult> {
    const includeTotal = options?.includeTotal ?? false; // Default to false for performance
    
    // Prefer cursor-based pagination when cursor is provided (much faster)
    // Otherwise fall back to offset-based for backward compatibility
    const [data, total] = await this.groupsRepository.findAndCount({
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
      select: ['id', 'name', 'status', 'createdAt'] as Array<keyof Group>,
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
}
