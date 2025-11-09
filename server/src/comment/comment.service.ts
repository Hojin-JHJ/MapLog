import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Comment } from './comment.entity';
import { IsNull, Repository } from 'typeorm';
import { CreateCommentDto } from './dto/create-comment.dto';
import { User } from 'src/auth/user.entity';

@Injectable()
export class CommentService {
  constructor(
    @InjectRepository(Comment)
    private commentRepository: Repository<Comment>,
  ) {}

  async getCommentsByPost(postId: number): Promise<Comment[]> {
    return this.commentRepository.find({
      where: {
        post: { id: postId },
        parent: IsNull(),
      },
      relations: {
        children: {
          user: true,
          parent: true,
        },
      },
      order: {
        createdAt: 'ASC',
      },
    });
  }

  async createComment(
    postId: number,
    createCommentDto: CreateCommentDto,
    user: User,
  ): Promise<Comment> {
    const { content, parentId } = createCommentDto;

    const newComment = this.commentRepository.create({
      content,
      user,
      post: { id: postId },
      ...(parentId && { parent: { id: parentId } }),
    });

    return this.commentRepository.save(newComment);
  }

  async updateComment(
    commentId: number,
    content: string,
    user: User,
  ): Promise<Comment> {
    const comment = await this.commentRepository.findOne({
      where: { id: commentId },
      relations: ['user'],
    });
    if (!comment) {
      throw new NotFoundException('댓글을 찾을 수 없습니다.');
    }
    if (comment.user.id !== user.id) {
      throw new UnauthorizedException('댓글을 수정할 권한이 없습니다.');
    }

    comment.content = content;
    return this.commentRepository.save(comment);
  }

  async deleteComment(commentId: number, user: User): Promise<void> {
    const comment = await this.commentRepository.findOne({
      where: { id: commentId },
      relations: {
        user: true,
        post: {
          user: true,
        },
      },
    });
    if (!comment) {
      throw new NotFoundException('댓글을 찾을 수 없습니다.');
    }

    const isCommentAuthor = comment.user.id === user.id;
    const isPostAuthor = comment.post.user.id === user.id;

    if (!isCommentAuthor && !isPostAuthor) {
      throw new UnauthorizedException('댓글을 삭제할 권한이 없습니다.');
    }

    await this.commentRepository.remove(comment);
  }

  async getRepliesByParent(parentId: number, page: number) {
    const perPage = 5;
    const offset = (page - 1) * perPage;

    const [replies, total] = await this.commentRepository.findAndCount({
      where: { parent: { id: parentId } },
      order: { createdAt: 'ASC' },
      take: perPage,
      skip: offset,
    });

    const hasNextPage = offset + perPage < total;

    return { replies, hasNextPage };
  }
}
