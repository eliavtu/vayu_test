import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GroupsController } from './groups.controller';
import { GroupsService } from './groups.service';
import { GroupsRepository } from './groups.repository';
import { Group } from './group.entity';
import { GROUPS_SERVICE_TOKEN, GROUPS_REPOSITORY_TOKEN } from './groups.tokens';

@Module({
  imports: [TypeOrmModule.forFeature([Group])],
  controllers: [GroupsController],
  providers: [
    // Provide repository abstraction (DIP)
    {
      provide: GROUPS_REPOSITORY_TOKEN,
      useClass: GroupsRepository,
    },
    // Provide service abstraction (DIP)
    {
      provide: GROUPS_SERVICE_TOKEN,
      useClass: GroupsService,
    },
    // Also provide concrete classes for direct injection
    GroupsRepository,
    GroupsService,
  ],
  exports: [GROUPS_SERVICE_TOKEN, GROUPS_REPOSITORY_TOKEN, GroupsService, GroupsRepository],
})
export class GroupsModule {}
