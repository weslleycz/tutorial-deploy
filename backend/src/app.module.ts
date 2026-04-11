import { Module } from '@nestjs/common';
import { DatabaseModule } from './database';
import {
  UsersModule,
  PostsModule,
  AuthModule,
  CommentsModule,
} from './modules';

@Module({
  imports: [
    DatabaseModule,
    UsersModule,
    PostsModule,
    AuthModule,
    CommentsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
