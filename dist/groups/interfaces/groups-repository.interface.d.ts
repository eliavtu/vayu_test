import { Group } from '../group.entity';
export interface FindGroupsOptions {
    take: number;
    skip?: number;
    cursor?: number;
    order: {
        id: 'ASC' | 'DESC';
    };
    includeTotal?: boolean;
    select?: (keyof Group)[];
}
export interface IGroupsRepository {
    findAndCount(options: FindGroupsOptions): Promise<[Group[], number | null]>;
    updateStatus(groupId: number, status: string): Promise<void>;
}
