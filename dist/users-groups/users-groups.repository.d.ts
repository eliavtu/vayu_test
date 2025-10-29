import { Repository } from 'typeorm';
import { UserGroup } from './user-group.entity';
import { IUsersGroupsRepository } from './interfaces/users-groups-repository.interface';
export declare class UsersGroupsRepository implements IUsersGroupsRepository {
    private readonly typeOrmRepository;
    constructor(typeOrmRepository: Repository<UserGroup>);
    findByUserId(userId: number): Promise<UserGroup | null>;
    delete(userId: number, groupId: number): Promise<void>;
    countByGroupId(groupId: number): Promise<number>;
}
