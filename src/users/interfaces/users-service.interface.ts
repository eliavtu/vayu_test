import { User, UserStatus } from '../user.entity';

export interface PaginatedUsersResult {
  data: User[];
  total: number | null; // null when count is skipped for performance
  limit: number;
  offset?: number; // Optional for offset-based pagination
  nextCursor?: number; // For cursor-based pagination (more efficient)
  hasMore?: boolean; // Indicates if more records exist
}

export interface UpdateUsersStatusResult {
  updatedCount: number;
}

export interface FindAllOptions {
  cursor?: number; // Use cursor instead of offset for better performance
  includeTotal?: boolean; // Skip expensive COUNT(*) query if not needed
}

export interface IUsersService {
  findAll(limit?: number, offset?: number, options?: FindAllOptions): Promise<PaginatedUsersResult>;
  updateUsersStatuses(updates: Array<{ userId: number; status: UserStatus }>): Promise<UpdateUsersStatusResult>;
}
