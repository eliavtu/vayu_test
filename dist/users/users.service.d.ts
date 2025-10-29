import { IUsersService, PaginatedUsersResult, UpdateUsersStatusResult } from './interfaces/users-service.interface';
import { IUsersRepository } from './interfaces/users-repository.interface';
import { UserStatus } from './user.entity';
export declare class UsersService implements IUsersService {
    private readonly usersRepository;
    constructor(usersRepository: IUsersRepository);
    findAll(limit?: number, offset?: number, options?: {
        cursor?: number;
        includeTotal?: boolean;
    }): Promise<PaginatedUsersResult>;
    updateUsersStatuses(updates: Array<{
        userId: number;
        status: UserStatus;
    }>): Promise<UpdateUsersStatusResult>;
}
