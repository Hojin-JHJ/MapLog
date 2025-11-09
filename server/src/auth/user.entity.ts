import { Comment } from 'src/comment/comment.entity';
import { Favorite } from 'src/favorite/favorite.entity';
import { Like } from 'src/like/like.entity';
import { Post } from 'src/post/post.entity';
import { Recommendation } from 'src/recommendation/recommendation.entity';
import { Tcti } from 'src/tcti/tcti.entity';
import {
  BaseEntity,
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  Unique,
  UpdateDateColumn,
} from 'typeorm';

export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
}

export enum MarkerColor {
  RED = 'red',
  BLUE = 'blue',
  GREEN = 'green',
  YELLOW = 'yellow',
  PURPLE = 'purple',
}

@Entity()
@Unique(['email'])
export class User extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  loginType: 'email' | 'kakao' | 'apple';

  @Column()
  email: string;

  @Column()
  password: string;

  @Column({ nullable: true })
  nickname?: string;

  @Column({ nullable: true })
  imageUri?: string;

  @Column({ nullable: true })
  kakaoImageUri?: string;

  @Column({ nullable: true })
  age?: number;

  @Column({ nullable: true })
  gender?: Gender;

  @Column({ nullable: true })
  address?: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date | null;

  @Column({ name: 'red', nullable: true, default: '' })
  red: string;

  @Column({ name: 'yellow', nullable: true, default: '' })
  yellow: string;

  @Column({ name: 'green', nullable: true, default: '' })
  green: string;

  @Column({ name: 'blue', nullable: true, default: '' })
  blue: string;

  @Column({ name: 'purple', nullable: true, default: '' })
  purple: string;

  @Column({ nullable: true })
  hashedRefreshToken?: string;

  @OneToMany(() => Post, (post) => post.user, { eager: false })
  post: Post[];

  @OneToMany(() => Favorite, (favorite) => favorite.user)
  favorites: Favorite[];

  @OneToMany(() => Like, (like) => like.user)
  like: Like[];

  @OneToMany(() => Comment, (comment) => comment.user)
  comment: Comment[];

  @OneToOne(() => Tcti, (tcti) => tcti.user)
  tcti: Tcti;

  @OneToMany(() => Recommendation, (recommendation) => recommendation.user)
  recommendations: Recommendation[];
}
