"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const users_tokens_1 = require("./users.tokens");
let UsersService = class UsersService {
    constructor(usersRepository) {
        this.usersRepository = usersRepository;
    }
    async findAll(limit = 10, offset, options) {
        var _a;
        const includeTotal = (_a = options === null || options === void 0 ? void 0 : options.includeTotal) !== null && _a !== void 0 ? _a : false;
        const [data, total] = await this.usersRepository.findAndCount({
            take: limit,
            ...((options === null || options === void 0 ? void 0 : options.cursor) !== undefined
                ? { cursor: options.cursor }
                : { skip: offset !== null && offset !== void 0 ? offset : 0 }),
            order: {
                id: 'ASC',
            },
            includeTotal,
            select: ['id', 'name', 'email', 'status', 'createdAt'],
        });
        let nextCursor;
        let hasMore;
        if (data.length > 0) {
            const lastItem = data[data.length - 1];
            nextCursor = lastItem.id;
            if ((options === null || options === void 0 ? void 0 : options.cursor) !== undefined) {
                hasMore = data.length === limit;
            }
            else if (offset !== undefined) {
                if (total !== null) {
                    hasMore = offset + data.length < total;
                }
                else {
                    hasMore = data.length === limit;
                }
            }
            else {
                hasMore = data.length === limit;
            }
        }
        return {
            data,
            total,
            limit,
            ...(offset !== undefined && { offset }),
            ...(nextCursor !== undefined && { nextCursor }),
            ...(hasMore !== undefined && { hasMore }),
        };
    }
    async updateUsersStatuses(updates) {
        try {
            const updatedCount = await this.usersRepository.updateStatuses(updates);
            return { updatedCount };
        }
        catch (error) {
            const message = error instanceof Error ? error.message : 'Failed to update user statuses. All updates were rolled back.';
            throw new common_1.BadRequestException(message);
        }
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(users_tokens_1.USERS_REPOSITORY_TOKEN)),
    __metadata("design:paramtypes", [Object])
], UsersService);
//# sourceMappingURL=users.service.js.map