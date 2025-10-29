import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { HealthModule } from './health/health.module';
import { DatabaseModule } from './database/database.module';
import { UsersModule } from './users/users.module';
import { GroupsModule } from './groups/groups.module';
import { UsersGroupsModule } from './users-groups/users-groups.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DatabaseModule,
    HealthModule,
    UsersModule,
    GroupsModule,
    UsersGroupsModule,
  ],
})
export class AppModule {}


