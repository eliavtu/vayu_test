import { Controller, Get, Query, Patch, Body, UsePipes, ValidationPipe } from '@nestjs/common';
import { UsersService } from './users.service';
import { PaginationDto } from './dto/pagination.dto';
import { PaginatedUsersResponseDto } from './dto/paginated-users-response.dto';
import { UpdateUsersStatusDto } from './dto/update-users-status.dto';
import { UpdateUsersStatusResponseDto } from './dto/update-users-status-response.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @UsePipes(new ValidationPipe({ transform: true, whitelist: true, forbidNonWhitelisted: false }))
  async findAll(@Query() query: PaginationDto): Promise<PaginatedUsersResponseDto> {
    const limit = query.limit ?? 10;
    const offset = query.offset;
    const cursor = query.cursor;
    const includeTotal = query.includeTotal ?? false; // Default to false for performance
    
    // Prefer cursor-based pagination if cursor is provided (much faster for big data)
    // Otherwise use offset-based for backward compatibility
    return this.usersService.findAll(limit, offset, {
      cursor,
      includeTotal,
    });
  }

  @Patch('statuses')
  @UsePipes(new ValidationPipe({ transform: true, whitelist: true }))
  async updateUsersStatuses(
    @Body() body: UpdateUsersStatusDto,
  ): Promise<UpdateUsersStatusResponseDto> {
    const updates = body.updates.map((u) => ({ userId: u.userId, status: u.status }));
    const result = await this.usersService.updateUsersStatuses(updates);
    
    return {
      updatedCount: result.updatedCount,
      message: `Successfully updated ${result.updatedCount} user(s) status`,
    };
  }
}