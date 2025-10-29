import { UserStatus } from '../user.entity';
export declare class UserStatusUpdateItem {
    userId: number;
    status: UserStatus;
}
export declare class UpdateUsersStatusDto {
    updates: UserStatusUpdateItem[];
}
