import { UserGroup } from '../user-group.entity';
export interface IUsersGroupsRepository {
    findByUserId(userId: number): Promise<UserGroup | null>;
    delete(userId: number, groupId: number): Promise<void>;
    countByGroupId(groupId: number): Promise<number>;
}
