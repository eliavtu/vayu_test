import { Repository, DataSource } from 'typeorm';
import { User, UserStatus } from './user.entity';
import { IUsersRepository } from './interfaces/users-repository.interface';
export declare class UsersRepository implements IUsersRepository {
    private readonly typeOrmRepository;
    private readonly dataSource;
    constructor(typeOrmRepository: Repository<User>, dataSource: DataSource);
    findAndCount(options: {
        take: number;
        skip?: number;
        cursor?: number;
        order: {
            id: 'ASC' | 'DESC';
        };
        includeTotal?: boolean;
        select?: (keyof User)[];
    }): Promise<[User[], number | null]>;
    updateStatuses(updates: Array<{
        userId: number;
        status: UserStatus;
    }>): Promise<number>;
}
