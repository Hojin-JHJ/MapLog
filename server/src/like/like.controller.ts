import {
  Controller,
  Delete,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { GetUser } from 'src/@common/decorators/get-user.decorator';
import { User } from 'src/auth/user.entity';
import { LikeService } from './like.service';

@Controller('posts/:postId/like')
@UseGuards(AuthGuard())
export class LikeController {
  constructor(private likeService: LikeService) {}

  @Post()
  likePost(
    @Param('postId', ParseIntPipe) postId: number,
    @GetUser() user: User,
  ) {
    return this.likeService.likePost(postId, user);
  }

  @Delete()
  unlikePost(
    @Param('postId', ParseIntPipe) postId: number,
    @GetUser() user: User,
  ) {
    return this.likeService.unlikePost(postId, user);
  }
}
