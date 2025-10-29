import { Repository } from 'typeorm';
import { Group } from './group.entity';
import { IGroupsRepository } from './interfaces/groups-repository.interface';
export declare class GroupsRepository implements IGroupsRepository {
    private readonly typeOrmRepository;
    constructor(typeOrmRepository: Repository<Group>);
    findAndCount(options: {
        take: number;
        skip?: number;
        cursor?: number;
        order: {
            id: 'ASC' | 'DESC';
        };
        includeTotal?: boolean;
        select?: (keyof Group)[];
    }): Promise<[Group[], number | null]>;
    updateStatus(groupId: number, status: string): Promise<void>;
}
