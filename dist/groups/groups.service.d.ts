import { IGroupsService, PaginatedGroupsResult } from './interfaces/groups-service.interface';
import { IGroupsRepository } from './interfaces/groups-repository.interface';
export declare class GroupsService implements IGroupsService {
    private readonly groupsRepository;
    constructor(groupsRepository: IGroupsRepository);
    findAll(limit?: number, offset?: number, options?: {
        cursor?: number;
        includeTotal?: boolean;
    }): Promise<PaginatedGroupsResult>;
}
