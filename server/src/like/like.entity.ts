import { Post } from 'src/post/post.entity';
import { User } from 'src/auth/user.entity';
import {
  BaseEntity,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';

@Entity()
@Unique(['user', 'post'])
export class Like extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @ManyToOne(() => User, (user) => user.like, { onDelete: 'CASCADE' })
  user: User;

  @ManyToOne(() => Post, (post) => post.like, { onDelete: 'CASCADE' })
  post: Post;
}
