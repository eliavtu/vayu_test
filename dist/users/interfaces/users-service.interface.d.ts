import { User, UserStatus } from '../user.entity';
export interface PaginatedUsersResult {
    data: User[];
    total: number | null;
    limit: number;
    offset?: number;
    nextCursor?: number;
    hasMore?: boolean;
}
export interface UpdateUsersStatusResult {
    updatedCount: number;
}
export interface FindAllOptions {
    cursor?: number;
    includeTotal?: boolean;
}
export interface IUsersService {
    findAll(limit?: number, offset?: number, options?: FindAllOptions): Promise<PaginatedUsersResult>;
    updateUsersStatuses(updates: Array<{
        userId: number;
        status: UserStatus;
    }>): Promise<UpdateUsersStatusResult>;
}
