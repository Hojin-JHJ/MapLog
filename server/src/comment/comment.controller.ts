import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
  ValidationPipe,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { GetUser } from 'src/@common/decorators/get-user.decorator';
import { User } from 'src/auth/user.entity';
import { CommentService } from './comment.service';
import { CreateCommentDto } from './dto/create-comment.dto';

@Controller()
@UseGuards(AuthGuard())
export class CommentController {
  constructor(private commentService: CommentService) {}

  @Get('posts/:postId/comments')
  getCommentsByPost(@Param('postId', ParseIntPipe) postId: number) {
    return this.commentService.getCommentsByPost(postId);
  }

  @Post('posts/:postId/comments')
  createComment(
    @Param('postId', ParseIntPipe) postId: number,
    @Body(ValidationPipe) createCommentDto: CreateCommentDto,
    @GetUser() user: User,
  ) {
    return this.commentService.createComment(postId, createCommentDto, user);
  }

  @Patch('comments/:commentId')
  updateComment(
    @Param('commentId', ParseIntPipe) commentId: number,
    @Body('content') content: string,
    @GetUser() user: User,
  ) {
    return this.commentService.updateComment(commentId, content, user);
  }

  @Delete('comments/:commentId')
  deleteComment(
    @Param('commentId', ParseIntPipe) commentId: number,
    @GetUser() user: User,
  ) {
    return this.commentService.deleteComment(commentId, user);
  }

  @Get('comments/:commentId/replies')
  getRepliesByParent(
    @Param('commentId', ParseIntPipe) commentId: number,
    @Query('page', new ParseIntPipe({ optional: true })) page: number = 1,
  ) {
    return this.commentService.getRepliesByParent(commentId, page);
  }
}
