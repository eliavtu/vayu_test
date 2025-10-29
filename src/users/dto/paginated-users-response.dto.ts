import { User } from '../user.entity';

export class PaginatedUsersResponseDto {
  data!: User[];
  total!: number | null; // null when count is skipped for performance
  limit!: number;
  offset?: number; // Optional for offset-based pagination
  nextCursor?: number; // For cursor-based pagination (more efficient)
  hasMore?: boolean; // Indicates if more records exist
}
