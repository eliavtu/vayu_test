import { DataSource } from 'typeorm';
import { IUsersGroupsService } from './interfaces/users-groups-service.interface';
export declare class UsersGroupsService implements IUsersGroupsService {
    private readonly dataSource;
    constructor(dataSource: DataSource);
    removeUserFromGroup(userId: number): Promise<void>;
}
