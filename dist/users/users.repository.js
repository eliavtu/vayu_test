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
exports.UsersRepository = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("./user.entity");
let UsersRepository = class UsersRepository {
    constructor(typeOrmRepository, dataSource) {
        this.typeOrmRepository = typeOrmRepository;
        this.dataSource = dataSource;
    }
    async findAndCount(options) {
        const { take, skip, cursor, order, includeTotal = false, select } = options;
        const queryBuilder = this.typeOrmRepository.createQueryBuilder('user');
        if (select && select.length > 0) {
            queryBuilder.select(select.map(col => `user.${col}`));
        }
        if (cursor !== undefined) {
            if (order.id === 'ASC') {
                queryBuilder.where('user.id > :cursor', { cursor });
            }
            else {
                queryBuilder.where('user.id < :cursor', { cursor });
            }
        }
        else if (skip !== undefined) {
            queryBuilder.skip(skip);
        }
        queryBuilder
            .orderBy('user.id', order.id)
            .take(take);
        const data = await queryBuilder.getMany();
        const total = includeTotal
            ? await this.typeOrmRepository.count().catch(() => {
                return null;
            })
            : null;
        return [data, total];
    }
    async updateStatuses(updates) {
        return await this.dataSource.transaction(async (transactionalEntityManager) => {
            if (updates.length === 0) {
                return 0;
            }
            const userIds = updates.map((u) => u.userId);
            const caseStatements = updates
                .map(() => `WHEN ? THEN ?`)
                .join(' ');
            const params = [];
            updates.forEach((update) => {
                params.push(update.userId, update.status);
            });
            params.push(...userIds);
            const query = `
        UPDATE users 
        SET status = CASE id ${caseStatements} END
        WHERE id IN (${userIds.map(() => '?').join(',')})
      `;
            const result = await transactionalEntityManager.query(query, params);
            const affectedRows = result.affectedRows || 0;
            if (affectedRows !== updates.length) {
                const existingUsers = await transactionalEntityManager
                    .createQueryBuilder(user_entity_1.User, 'user')
                    .select('user.id', 'id')
                    .where('user.id IN (:...userIds)', { userIds })
                    .getRawMany();
                const existingUserIds = new Set(existingUsers.map((u) => u.id));
                const missingUserIds = userIds.filter((id) => !existingUserIds.has(id));
                throw new Error(`Users with IDs [${missingUserIds.join(', ')}] do not exist`);
            }
            return affectedRows;
        });
    }
};
exports.UsersRepository = UsersRepository;
exports.UsersRepository = UsersRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(1, (0, typeorm_1.InjectDataSource)()),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.DataSource])
], UsersRepository);
//# sourceMappingURL=users.repository.js.map