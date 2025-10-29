import { Group } from '../group.entity';
export declare class PaginatedGroupsResponseDto {
    data: Group[];
    total: number | null;
    limit: number;
    offset?: number;
    nextCursor?: number;
    hasMore?: boolean;
}
