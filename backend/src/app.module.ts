import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { JwtAuthMiddleware } from './auth/jwt-auth.middleware';
import { ChannelsModule } from './channels/channels.module';
import { AuthModule } from './auth/auth.module';
import { MessagesModule } from './messages/messages.module';
import { WorkspacesModule } from './workspaces/workspaces.module';
import { SharedModule } from './shared/shared.module';

@Module({
  imports: [
    SharedModule,
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST ?? 'localhost',
      port: Number(process.env.DB_PORT ?? 5432),
      username: process.env.DB_USER ?? 'postgres',
      password: process.env.DB_PASSWORD ?? '1234',
      database: process.env.DB_NAME ?? 'postgres',
      synchronize: true,
      autoLoadEntities: true,
      connectTimeoutMS: 10000,
      extra: {
        // Pool size — enough headroom for HTTP + WebSocket + scheduler concurrency
        max: 20,
        min: 2,
        // How long a client can sit idle before being destroyed
        idleTimeoutMillis: 60000,
        // How long to wait for a free connection before throwing
        connectionTimeoutMillis: 10000,
        // Keep TCP connections alive so the OS doesn't silently drop them
        keepAlive: true,
        keepAliveInitialDelayMillis: 10000,
      },
    }),
    JwtModule.register({
      secret: process.env.JWT_SECRET ?? 'dev_secret_change_me',
    }),
    UsersModule,
    AuthModule,
    ChannelsModule,
    MessagesModule,
    WorkspacesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtAuthMiddleware)
      .forRoutes('{*path}');
  }
}
