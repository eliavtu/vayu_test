import { User, UserStatus } from '../user.entity';

export interface FindUsersOptions {
  take: number;
  skip?: number;
  cursor?: number; // For cursor-based pagination (more efficient)
  order: { id: 'ASC' | 'DESC' };
  includeTotal?: boolean; // Make COUNT optional for performance
  select?: (keyof User)[]; // Only select needed columns
}

export interface IUsersRepository {
  findAndCount(options: FindUsersOptions): Promise<[User[], number | null]>;
  updateStatuses(updates: Array<{ userId: number; status: UserStatus }>): Promise<number>;
}
