import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { IUsersGroupsService } from './interfaces/users-groups-service.interface';
import { UserGroup } from './user-group.entity';
import { Group } from '../groups/group.entity';

@Injectable()
export class UsersGroupsService implements IUsersGroupsService {
  constructor(
    @InjectDataSource()
    private readonly dataSource: DataSource,
  ) { }

  async removeUserFromGroup(userId: number): Promise<void> {
    // Use transaction to ensure atomicity: user removal and group status update happen together or not at all
    await this.dataSource.transaction(async (transactionalEntityManager) => {
      // Get group_id first (needed for later checks) - single query with indexed lookup
      const userGroup = await transactionalEntityManager.findOne(UserGroup, {
        where: { userId },
        select: ['groupId'],
      });

      if (!userGroup) {
        throw new NotFoundException(`User ${userId} is not associated with any group`);
      }

      const groupId = userGroup.groupId;

      // Delete the user from the group
      await transactionalEntityManager.delete(UserGroup, { userId, groupId });

      // Optimized: Use EXISTS with LIMIT instead of COUNT for better performance
      // EXISTS with LIMIT stops at first match (O(1) best case vs O(n) for COUNT)
      // This is critical for groups with many members
      const hasMembers = await transactionalEntityManager
        .createQueryBuilder(UserGroup, 'ug')
        .where('ug.group_id = :groupId', { groupId })
        .limit(1)
        .getExists();

      // Update group status to 'empty' if no members remain
      if (!hasMembers) {
        await transactionalEntityManager.update(Group, groupId, { status: 'empty' });
      }
    });
  }
}

