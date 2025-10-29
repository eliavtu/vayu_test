import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { UsersRepository } from './users.repository';
import { User } from './user.entity';
import { USERS_SERVICE_TOKEN, USERS_REPOSITORY_TOKEN } from './users.tokens';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [UsersController],
  providers: [
    // Provide repository abstraction (DIP)
    {
      provide: USERS_REPOSITORY_TOKEN,
      useClass: UsersRepository,
    },
    // Provide service abstraction (DIP)
    {
      provide: USERS_SERVICE_TOKEN,
      useClass: UsersService,
    },
    // Also provide concrete classes for direct injection
    UsersRepository,
    UsersService,
  ],
  exports: [USERS_SERVICE_TOKEN, USERS_REPOSITORY_TOKEN, UsersService, UsersRepository],
})
export class UsersModule {}