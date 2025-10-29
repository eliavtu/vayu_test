import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersGroupsController } from './users-groups.controller';
import { UsersGroupsService } from './users-groups.service';
import { UsersGroupsRepository } from './users-groups.repository';
import { UserGroup } from './user-group.entity';
import { USERS_GROUPS_SERVICE_TOKEN, USERS_GROUPS_REPOSITORY_TOKEN } from './users-groups.tokens';
import { GroupsModule } from '../groups/groups.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserGroup]),
    GroupsModule, // Import GroupsModule to access GroupsRepository
  ],
  controllers: [UsersGroupsController],
  providers: [
    // Provide repository abstraction (DIP)
    {
      provide: USERS_GROUPS_REPOSITORY_TOKEN,
      useClass: UsersGroupsRepository,
    },
    // Provide service abstraction (DIP)
    {
      provide: USERS_GROUPS_SERVICE_TOKEN,
      useClass: UsersGroupsService,
    },
    // Also provide concrete classes for direct injection
    UsersGroupsRepository,
    UsersGroupsService,
  ],
  exports: [USERS_GROUPS_SERVICE_TOKEN, USERS_GROUPS_REPOSITORY_TOKEN, UsersGroupsService, UsersGroupsRepository],
})
export class UsersGroupsModule {}

