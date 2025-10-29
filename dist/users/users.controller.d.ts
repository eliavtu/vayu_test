import { UsersService } from './users.service';
import { PaginationDto } from './dto/pagination.dto';
import { PaginatedUsersResponseDto } from './dto/paginated-users-response.dto';
import { UpdateUsersStatusDto } from './dto/update-users-status.dto';
import { UpdateUsersStatusResponseDto } from './dto/update-users-status-response.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    findAll(query: PaginationDto): Promise<PaginatedUsersResponseDto>;
    updateUsersStatuses(body: UpdateUsersStatusDto): Promise<UpdateUsersStatusResponseDto>;
}
