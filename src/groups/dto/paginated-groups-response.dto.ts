import { Group } from '../group.entity';

export class PaginatedGroupsResponseDto {
  data!: Group[];
  total!: number | null; // null when count is skipped for performance
  limit!: number;
  offset?: number; // Optional for offset-based pagination
  nextCursor?: number; // For cursor-based pagination (more efficient)
  hasMore?: boolean; // Indicates if more records exist
}
