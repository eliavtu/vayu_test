import { Controller, Delete, Param, ParseIntPipe, UsePipes, ValidationPipe } from '@nestjs/common';
import { UsersGroupsService } from './users-groups.service';

@Controller('users-groups')
export class UsersGroupsController {
  constructor(private readonly usersGroupsService: UsersGroupsService) {}

  @Delete('users/:userId')
  @UsePipes(new ValidationPipe({ transform: true, whitelist: true }))
  async removeUserFromGroup(
    @Param('userId', ParseIntPipe) userId: number,
  ): Promise<{ message: string }> {
    await this.usersGroupsService.removeUserFromGroup(userId);
    return { message: `User ${userId} successfully removed from their group` };
  }
}

