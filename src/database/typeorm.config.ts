import { TypeOrmModuleAsyncOptions } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DataSourceOptions } from 'typeorm';
import { User } from '../users/user.entity';
import { Group } from '../groups/group.entity';
import { UserGroup } from '../users-groups/user-group.entity';

export const typeOrmConfig: TypeOrmModuleAsyncOptions = {
  imports: [ConfigModule],
  useFactory: async (config: ConfigService) => {
    const options: DataSourceOptions & { retryAttempts?: number; retryDelay?: number; extra?: any } = {
      type: 'mysql',
      host: config.get<string>('DB_HOST', 'localhost'),
      port: Number(config.get<string>('DB_PORT', '3306')),
      username: config.get<string>('DB_USERNAME', 'user'),
      password: config.get<string>('DB_PASSWORD', 'password'),
      database: config.get<string>('DB_DATABASE', 'mydatabase'),
      entities: [User, Group, UserGroup],
      synchronize: false,
      logging: false,
      // Retry DB connection during container startup without needing Docker healthchecks
      retryAttempts: 20,
      retryDelay: 3000,
      // Connection pool optimization for high traffic
      extra: {
        connectionLimit: 20, // Max connections in pool (adjust based on DB server capacity)
        acquireTimeout: 60000, // Wait up to 60s to acquire connection
        timeout: 60000, // Query timeout
        // Enable query result caching at driver level
        enableKeepAlive: true,
        keepAliveInitialDelay: 0,
      },
    };
    return options;
  },
  inject: [ConfigService],
};


