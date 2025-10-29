export interface IUsersGroupsService {
    removeUserFromGroup(userId: number): Promise<void>;
}
