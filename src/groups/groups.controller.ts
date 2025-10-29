import { Controller, Get, Query, UsePipes, ValidationPipe } from '@nestjs/common';
import { GroupsService } from './groups.service';
import { PaginationDto } from './dto/pagination.dto';
import { PaginatedGroupsResponseDto } from './dto/paginated-groups-response.dto';

@Controller('groups')
export class GroupsController {
  constructor(private readonly groupsService: GroupsService) {}

  @Get()
  @UsePipes(new ValidationPipe({ transform: true, whitelist: true, forbidNonWhitelisted: false }))
  async findAll(@Query() query: PaginationDto): Promise<PaginatedGroupsResponseDto> {
    const limit = query.limit ?? 10;
    const offset = query.offset;
    const cursor = query.cursor;
    const includeTotal = query.includeTotal ?? false; // Default to false for performance
    
    // Prefer cursor-based pagination if cursor is provided (much faster for big data)
    // Otherwise use offset-based for backward compatibility
    return this.groupsService.findAll(limit, offset, {
      cursor,
      includeTotal,
    });
  }
}
