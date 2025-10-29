import { GroupsService } from './groups.service';
import { PaginationDto } from './dto/pagination.dto';
import { PaginatedGroupsResponseDto } from './dto/paginated-groups-response.dto';
export declare class GroupsController {
    private readonly groupsService;
    constructor(groupsService: GroupsService);
    findAll(query: PaginationDto): Promise<PaginatedGroupsResponseDto>;
}
