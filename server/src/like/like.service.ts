import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Like } from './like.entity';
import { User } from 'src/auth/user.entity';
import { Post } from 'src/post/post.entity';

@Injectable()
export class LikeService {
  constructor(
    @InjectRepository(Like)
    private likeRepository: Repository<Like>,
    @InjectRepository(Post)
    private postRepository: Repository<Post>,
  ) {}

  async likePost(postId: number, user: User): Promise<Like> {
    const post = await this.postRepository.findOneBy({ id: postId });
    if (!post) {
      throw new NotFoundException('게시물을 찾을 수 없습니다.');
    }

    const existingLike = await this.likeRepository.findOneBy({
      post: { id: postId },
      user: { id: user.id },
    });

    if (existingLike) {
      return existingLike;
    }

    const newLike = this.likeRepository.create({
      user,
      post: { id: postId },
    });

    return this.likeRepository.save(newLike);
  }

  async unlikePost(postId: number, user: User): Promise<void> {
    const result = await this.likeRepository.delete({
      post: { id: postId },
      user: { id: user.id },
    });
  }
}
