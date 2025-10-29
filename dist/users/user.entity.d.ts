export declare enum UserStatus {
    PENDING = "pending",
    ACTIVE = "active",
    BLOCKED = "blocked"
}
export declare class User {
    id: number;
    name: string;
    email: string;
    status: UserStatus;
    createdAt: Date;
}
