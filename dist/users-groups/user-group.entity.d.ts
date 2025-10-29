import { User } from '../users/user.entity';
import { Group } from '../groups/group.entity';
export declare class UserGroup {
    userId: number;
    groupId: number;
    user: User;
    group: Group;
}
