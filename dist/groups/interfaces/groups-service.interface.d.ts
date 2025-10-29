import { Group } from '../group.entity';
export interface PaginatedGroupsResult {
    data: Group[];
    total: number | null;
    limit: number;
    offset?: number;
    nextCursor?: number;
    hasMore?: boolean;
}
export interface FindAllOptions {
    cursor?: number;
    includeTotal?: boolean;
}
export interface IGroupsService {
    findAll(limit?: number, offset?: number, options?: FindAllOptions): Promise<PaginatedGroupsResult>;
}
