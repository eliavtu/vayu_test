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
exports.UsersGroupsRepository = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_group_entity_1 = require("./user-group.entity");
let UsersGroupsRepository = class UsersGroupsRepository {
    constructor(typeOrmRepository) {
        this.typeOrmRepository = typeOrmRepository;
    }
    async findByUserId(userId) {
        return this.typeOrmRepository.findOne({
            where: { userId },
        });
    }
    async delete(userId, groupId) {
        await this.typeOrmRepository.delete({ userId, groupId });
    }
    async countByGroupId(groupId) {
        return this.typeOrmRepository.count({
            where: { groupId },
        });
    }
};
exports.UsersGroupsRepository = UsersGroupsRepository;
exports.UsersGroupsRepository = UsersGroupsRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_group_entity_1.UserGroup)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], UsersGroupsRepository);
//# sourceMappingURL=users-groups.repository.js.map