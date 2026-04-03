import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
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

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST ?? 'localhost',
      port: Number(process.env.DB_PORT ?? 5432),
      username: process.env.DB_USER ?? 'postgres',
      password: process.env.DB_PASSWORD ?? '1234',
      database: process.env.DB_NAME ?? 'postgres',
      // During early development we auto-sync to keep the project "drop-in".
      // In production you should use migrations instead.
      synchronize: true,
      autoLoadEntities: true,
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
      .exclude(
        // Basic health/root endpoints shouldn't require auth
        { path: '/', method: RequestMethod.GET },
        // Allow unauthenticated register/login
        { path: 'users', method: RequestMethod.POST },
        { path: 'api/users', method: RequestMethod.POST },
        { path: 'users/login', method: RequestMethod.POST },
        { path: 'api/users/login', method: RequestMethod.POST },
        { path: 'auth', method: RequestMethod.POST },
        { path: 'api/auth', method: RequestMethod.POST },
        { path: 'auth/login', method: RequestMethod.POST },
        { path: 'api/auth/login', method: RequestMethod.POST },
        // Workspace list by email is public (welcome page)
        { path: 'workspaces', method: RequestMethod.GET },
        { path: 'api/workspaces', method: RequestMethod.GET },
        // Individual workspace lookup is also public (for welcome page)
        { path: 'workspaces/:id', method: RequestMethod.GET },
        { path: 'api/workspaces/:id', method: RequestMethod.GET },
        // Workspace channels list is public (for post-login redirect)
        { path: 'workspaces/:id/channels', method: RequestMethod.GET },
        { path: 'api/workspaces/:id/channels', method: RequestMethod.GET },
        // File download must be accessible via browser navigation (no auth header possible)
        { path: 'api/messages/download/(.*)', method: RequestMethod.GET },
        { path: 'messages/download/(.*)', method: RequestMethod.GET },
      )
      .forRoutes('*');
  }
}
