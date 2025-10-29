import { Group } from '../group.entity';

export interface FindGroupsOptions {
  take: number;
  skip?: number;
  cursor?: number; // For cursor-based pagination (more efficient)
  order: { id: 'ASC' | 'DESC' };
  includeTotal?: boolean; // Make COUNT optional for performance
  select?: (keyof Group)[]; // Only select needed columns
}

export interface IGroupsRepository {
  findAndCount(options: FindGroupsOptions): Promise<[Group[], number | null]>;
  updateStatus(groupId: number, status: string): Promise<void>;
}
