"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.typeOrmConfig = void 0;
const config_1 = require("@nestjs/config");
const user_entity_1 = require("../users/user.entity");
const group_entity_1 = require("../groups/group.entity");
const user_group_entity_1 = require("../users-groups/user-group.entity");
exports.typeOrmConfig = {
    imports: [config_1.ConfigModule],
    useFactory: async (config) => {
        const options = {
            type: 'mysql',
            host: config.get('DB_HOST', 'localhost'),
            port: Number(config.get('DB_PORT', '3306')),
            username: config.get('DB_USERNAME', 'user'),
            password: config.get('DB_PASSWORD', 'password'),
            database: config.get('DB_DATABASE', 'mydatabase'),
            entities: [user_entity_1.User, group_entity_1.Group, user_group_entity_1.UserGroup],
            synchronize: false,
            logging: false,
            retryAttempts: 20,
            retryDelay: 3000,
            extra: {
                connectionLimit: 20,
                acquireTimeout: 60000,
                timeout: 60000,
                enableKeepAlive: true,
                keepAliveInitialDelay: 0,
            },
        };
        return options;
    },
    inject: [config_1.ConfigService],
};
//# sourceMappingURL=typeorm.config.js.map