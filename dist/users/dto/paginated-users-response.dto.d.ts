import { User } from '../user.entity';
export declare class PaginatedUsersResponseDto {
    data: User[];
    total: number | null;
    limit: number;
    offset?: number;
    nextCursor?: number;
    hasMore?: boolean;
}
