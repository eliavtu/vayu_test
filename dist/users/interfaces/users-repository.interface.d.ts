import { User, UserStatus } from '../user.entity';
export interface FindUsersOptions {
    take: number;
    skip?: number;
    cursor?: number;
    order: {
        id: 'ASC' | 'DESC';
    };
    includeTotal?: boolean;
    select?: (keyof User)[];
}
export interface IUsersRepository {
    findAndCount(options: FindUsersOptions): Promise<[User[], number | null]>;
    updateStatuses(updates: Array<{
        userId: number;
        status: UserStatus;
    }>): Promise<number>;
}
