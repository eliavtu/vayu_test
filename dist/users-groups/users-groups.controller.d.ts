import { UsersGroupsService } from './users-groups.service';
export declare class UsersGroupsController {
    private readonly usersGroupsService;
    constructor(usersGroupsService: UsersGroupsService);
    removeUserFromGroup(userId: number): Promise<{
        message: string;
    }>;
}
