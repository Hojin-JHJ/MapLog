import { Module } from '@nestjs/common';
import { PostController } from './post.controller';
import { PostService } from './post.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Post } from './post.entity';
import { AuthModule } from 'src/auth/auth.module';
import { Image } from 'src/image/image.entity';
import { Comment } from 'src/comment/comment.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Post, Image, Comment]), AuthModule],
  controllers: [PostController],
  providers: [PostService],
})
export class PostModule {}
