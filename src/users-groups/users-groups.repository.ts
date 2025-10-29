import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserGroup } from './user-group.entity';
import { IUsersGroupsRepository } from './interfaces/users-groups-repository.interface';

@Injectable()
export class UsersGroupsRepository implements IUsersGroupsRepository {
  constructor(
    @InjectRepository(UserGroup)
    private readonly typeOrmRepository: Repository<UserGroup>,
  ) {}

  async findByUserId(userId: number): Promise<UserGroup | null> {
    return this.typeOrmRepository.findOne({
      where: { userId },
    });
  }

  async delete(userId: number, groupId: number): Promise<void> {
    await this.typeOrmRepository.delete({ userId, groupId });
  }

  async countByGroupId(groupId: number): Promise<number> {
    return this.typeOrmRepository.count({
      where: { groupId },
    });
  }
}

