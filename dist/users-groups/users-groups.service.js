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
exports.UsersGroupsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_group_entity_1 = require("./user-group.entity");
const group_entity_1 = require("../groups/group.entity");
let UsersGroupsService = class UsersGroupsService {
    constructor(dataSource) {
        this.dataSource = dataSource;
    }
    async removeUserFromGroup(userId) {
        await this.dataSource.transaction(async (transactionalEntityManager) => {
            const userGroup = await transactionalEntityManager.findOne(user_group_entity_1.UserGroup, {
                where: { userId },
                select: ['groupId'],
            });
            if (!userGroup) {
                throw new common_1.NotFoundException(`User ${userId} is not associated with any group`);
            }
            const groupId = userGroup.groupId;
            await transactionalEntityManager.delete(user_group_entity_1.UserGroup, { userId, groupId });
            const hasMembers = await transactionalEntityManager
                .createQueryBuilder(user_group_entity_1.UserGroup, 'ug')
                .where('ug.group_id = :groupId', { groupId })
                .limit(1)
                .getExists();
            if (!hasMembers) {
                await transactionalEntityManager.update(group_entity_1.Group, groupId, { status: 'empty' });
            }
        });
    }
};
exports.UsersGroupsService = UsersGroupsService;
exports.UsersGroupsService = UsersGroupsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectDataSource)()),
    __metadata("design:paramtypes", [typeorm_2.DataSource])
], UsersGroupsService);
//# sourceMappingURL=users-groups.service.js.map