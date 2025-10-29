"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersGroupsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const users_groups_controller_1 = require("./users-groups.controller");
const users_groups_service_1 = require("./users-groups.service");
const users_groups_repository_1 = require("./users-groups.repository");
const user_group_entity_1 = require("./user-group.entity");
const users_groups_tokens_1 = require("./users-groups.tokens");
const groups_module_1 = require("../groups/groups.module");
let UsersGroupsModule = class UsersGroupsModule {
};
exports.UsersGroupsModule = UsersGroupsModule;
exports.UsersGroupsModule = UsersGroupsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([user_group_entity_1.UserGroup]),
            groups_module_1.GroupsModule,
        ],
        controllers: [users_groups_controller_1.UsersGroupsController],
        providers: [
            {
                provide: users_groups_tokens_1.USERS_GROUPS_REPOSITORY_TOKEN,
                useClass: users_groups_repository_1.UsersGroupsRepository,
            },
            {
                provide: users_groups_tokens_1.USERS_GROUPS_SERVICE_TOKEN,
                useClass: users_groups_service_1.UsersGroupsService,
            },
            users_groups_repository_1.UsersGroupsRepository,
            users_groups_service_1.UsersGroupsService,
        ],
        exports: [users_groups_tokens_1.USERS_GROUPS_SERVICE_TOKEN, users_groups_tokens_1.USERS_GROUPS_REPOSITORY_TOKEN, users_groups_service_1.UsersGroupsService, users_groups_repository_1.UsersGroupsRepository],
    })
], UsersGroupsModule);
//# sourceMappingURL=users-groups.module.js.map