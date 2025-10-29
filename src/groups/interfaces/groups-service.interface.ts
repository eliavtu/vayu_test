import { Group } from '../group.entity';

export interface PaginatedGroupsResult {
  data: Group[];
  total: number | null; // null when count is skipped for performance
  limit: number;
  offset?: number; // Optional for offset-based pagination
  nextCursor?: number; // For cursor-based pagination (more efficient)
  hasMore?: boolean; // Indicates if more records exist
}

export interface FindAllOptions {
  cursor?: number; // Use cursor instead of offset for better performance
  includeTotal?: boolean; // Skip expensive COUNT(*) query if not needed
}

export interface IGroupsService {
  findAll(limit?: number, offset?: number, options?: FindAllOptions): Promise<PaginatedGroupsResult>;
}
