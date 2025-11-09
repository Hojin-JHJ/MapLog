import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Post } from './post.entity';
import { IsNull, Repository, SelectQueryBuilder } from 'typeorm';
import { User } from 'src/auth/user.entity';
import { Image } from 'src/image/image.entity';
import { Comment } from 'src/comment/comment.entity';

@Injectable()
export class PostService {
  constructor(
    @InjectRepository(Post)
    private postRepository: Repository<Post>,
    @InjectRepository(Image)
    private imageRepository: Repository<Image>,
    @InjectRepository(Comment)
    private commentRepository: Repository<Comment>,
  ) {}

  async getAllMarkers(user: User) {
    try {
      const markers = await this.postRepository
        .createQueryBuilder('post')
        .where('post.userId = :userId', { userId: user.id })
        .select([
          'post.id',
          'post.latitude',
          'post.longitude',
          'post.color',
          'post.score',
        ])
        .getMany();

      return markers;
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        '마커를 가져오는 도중 에러가 발생했습니다.',
      );
    }
  }

  private transformPost(post: Post) {
    if (!post.images || post.images.length === 0) {
      const { images, ...rest } = post;
      return { ...rest, imageUris: [] };
    }

    const { images, ...rest } = post;
    const imageUris = [...images].sort((a, b) => a.id - b.id);

    return { ...rest, imageUris };
  }

  private getPostsWithOrderImages(posts: Post[]) {
    return posts.map((post) => this.transformPost(post));
  }

  private async getPostsBaseQuery(
    userId: number,
  ): Promise<SelectQueryBuilder<Post>> {
    return this.postRepository
      .createQueryBuilder('post')
      .leftJoinAndSelect('post.images', 'image')
      .where('post.userId = :userId', { userId })
      .orderBy('post.date', 'DESC');
  }

  async getMyPosts(page: number, user: User, q?: string) {
    const perPage = 10;
    const offset = (page - 1) * perPage;

    const queryBuilder = await this.getPostsBaseQuery(user.id);

    queryBuilder.loadRelationCountAndMap('post.commentsCount', 'post.comment');

    if (q) {
      queryBuilder.andWhere(
        '(post.title ILIKE :q OR post.description ILIKE :q)',
        { q: `%${q}%` },
      );
    }
    const posts = await queryBuilder.take(perPage).skip(offset).getMany();

    return this.getPostsWithOrderImages(posts);
  }

  async getPostById(id: number, user: User) {
    try {
      const foundPost = await this.postRepository
        .createQueryBuilder('post')
        .leftJoinAndSelect('post.images', 'image')
        .leftJoinAndSelect(
          'post.favorites',
          'favorite',
          'favorite.userId = :userId',
          { userId: user.id },
        )
        .loadRelationCountAndMap('post.commentsCount', 'post.comment')
        .where('post.userId = :userId', { userId: user.id })
        .andWhere('post.id = :id', { id })
        .getOne();

      if (!foundPost) {
        throw new NotFoundException('존재하지 않는 피드입니다.');
      }

      const { favorites, images, ...rest } = foundPost;
      const postWithIsFavorites = {
        ...rest,
        isFavorite: favorites.length > 0,
        imageUris: images,
      };

      return postWithIsFavorites;
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        '장소를 가져오는 도중 에러가 발생했습니다.',
      );
    }
  }

  async createPost(createPostDto: CreatePostDto, user: User) {
    try {
      const {
        latitude,
        longitude,
        color,
        address,
        title,
        description,
        date,
        score,
        imageUris,
        isSNS,
      } = createPostDto;
      const post = this.postRepository.create({
        latitude,
        longitude,
        color,
        address,
        title,
        description,
        date,
        score,
        isSNS: isSNS ?? false,
        user,
      });
      const images = imageUris.map((uri) => this.imageRepository.create(uri));
      post.images = images;

      await this.imageRepository.save(images);
      await this.postRepository.save(post);

      const { user: _, ...postWithoutUser } = post;
      return postWithoutUser;
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        '장소를 추가하는 도중 에러가 발생했습니다.',
      );
    }
  }

  async deletePost(id: number, user: User) {
    try {
      const result = await this.postRepository
        .createQueryBuilder('post')
        .delete()
        .from(Post)
        .where('userId = :userId', { userId: user.id })
        .andWhere('id = :id', { id })
        .execute();

      if (result.affected === 0) {
        throw new NotFoundException('존재하지 않는 피드입니다.');
      }

      return id;
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        '장소를 삭제하는 도중 에러가 발생했습니다.',
      );
    }
  }

  async updatePost(
    id: number,
    updatePostDto: Omit<CreatePostDto, 'latitude' | 'longitude' | 'address'>,
    user: User,
  ) {
    const postEntity = await this.postRepository.findOne({
      where: { id, user: { id: user.id } },
      relations: ['images'],
    });

    if (!postEntity) {
      throw new NotFoundException('존재하지 않는 피드입니다.');
    }

    const { title, description, color, date, score, imageUris, isSNS } =
      updatePostDto;

    if (postEntity.images?.length) {
      const imageIds = postEntity.images.map((img) => img.id);
      await this.imageRepository.delete(imageIds);
    }

    const newImages = imageUris.map((uri) => this.imageRepository.create(uri));
    await this.imageRepository.save(newImages);

    postEntity.title = title;
    postEntity.description = description;
    postEntity.color = color;
    postEntity.date = date;
    postEntity.score = score;
    postEntity.images = newImages;
    if (isSNS !== undefined) {
      postEntity.isSNS = isSNS;
    }

    try {
      await this.postRepository.save(postEntity);
      const { images, ...rest } = postEntity;
      return { ...rest, imageUris: newImages };
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        '장소를 수정하는 도중 에러가 발생했습니다.',
      );
    }
  }

  async getPostsByMonth(year: number, month: number, user: User) {
    const posts = await this.postRepository
      .createQueryBuilder('post')
      .where('post.userId = :userId', { userId: user.id })
      .andWhere('extract(year from post.date) = :year', { year })
      .andWhere('extract(month from post.date) = :month', { month })
      .select([
        'post.id AS id',
        'post.title AS title',
        'post.address AS address',
        'EXTRACT(DAY FROM post.date) AS date',
      ])
      .getRawMany();

    const groupPostsByDate = posts.reduce((acc, post) => {
      const { id, title, address, date } = post;

      if (!acc[date]) {
        acc[date] = [];
      }
      acc[date].push({ id, title, address });

      return acc;
    }, {});

    return groupPostsByDate;
  }

  async getSNSPosts(page: number, user: User, q?: string, tctiFilter?: string) {
    const perPage = 10;
    const offset = (page - 1) * perPage;

    try {
      const queryBuilder = this.postRepository
        .createQueryBuilder('post')
        .leftJoinAndSelect('post.user', 'user')
        .leftJoinAndSelect('user.tcti', 'tcti')
        .leftJoinAndSelect('post.images', 'image')
        .leftJoinAndSelect('post.like', 'myLike', 'myLike.userId = :userId', {
          userId: user.id,
        })
        .loadRelationCountAndMap('post.likesCount', 'post.like')
        .addSelect((subQuery) => {
          return subQuery
            .select('COUNT(comment.id)', 'count')
            .from(Comment, 'comment')
            .where('comment.postId = post.id')
            .andWhere('comment.parentId IS NULL');
        }, 'commentsCount')
        .where('post.isSNS = :isSNS', { isSNS: true });

      if (q) {
        queryBuilder.andWhere(
          '(post.title ILIKE :q OR user.nickname ILIKE :q)',
          { q: `%${q}%` },
        );
      }
      if (tctiFilter) {
        queryBuilder.andWhere('tcti.result = :tcti', { tcti: tctiFilter });
      }

      const results = await queryBuilder
        .orderBy('post.createdAt', 'DESC')
        .offset(offset)
        .limit(perPage)
        .getRawAndEntities();

      const finalResult = results.entities.map((post, index) => {
        const raw = results.raw[index];
        const isLiked = post.like.length > 0;
        const transformedPost = this.transformPost(post);

        return {
          ...transformedPost,
          isLiked,
          commentsCount: Number(raw.commentsCount),
        };
      });

      return finalResult;
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        '피드를 가져오는 도중 에러가 발생했습니다.',
      );
    }
  }

  async getSNSPostById(id: number, user: User) {
    try {
      const result = await this.postRepository
        .createQueryBuilder('post')
        .leftJoinAndSelect('post.user', 'user')
        .leftJoinAndSelect('user.tcti', 'tcti')
        .leftJoinAndSelect('post.images', 'image')
        .leftJoinAndSelect('post.like', 'myLike', 'myLike.userId = :userId', {
          userId: user.id,
        })
        .loadRelationCountAndMap('post.likesCount', 'post.like')
        .addSelect((subQuery) => {
          return subQuery
            .select('COUNT(comment.id)', 'count')
            .from(Comment, 'comment')
            .where('comment.postId = post.id')
            .andWhere('comment.parentId IS NULL');
        }, 'commentsCount')
        .where('post.id = :id', { id })
        .andWhere('post.isSNS = :isSNS', { isSNS: true })
        .getRawAndEntities();

      const foundPost = result.entities[0];
      const rawResult = result.raw[0];

      if (!foundPost) {
        throw new NotFoundException('존재하지 않거나 비공개된 피드입니다.');
      }

      const previewComments = await this.commentRepository.find({
        where: { post: { id: id }, parent: IsNull() },
        order: { createdAt: 'DESC' },
        take: 2,
      });

      const isLiked = foundPost.like.length > 0;
      const transformedPost = this.transformPost(foundPost);

      return {
        ...transformedPost,
        isLiked,
        comment: previewComments,
        commentsCount: Number(rawResult.commentsCount),
      };
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        '피드를 가져오는 도중 에러가 발생했습니다.',
      );
    }
  }

  async getSNSUserPosts(
    targetUserId: number,
    viewerUser: User,
    page: number = 1,
  ) {
    const perPage = 10;
    const offset = (page - 1) * perPage;

    try {
      const queryBuilder = this.postRepository
        .createQueryBuilder('post')
        .leftJoinAndSelect('post.user', 'user')
        .leftJoinAndSelect('user.tcti', 'tcti')
        .leftJoinAndSelect('post.images', 'image')
        .leftJoinAndSelect(
          'post.like',
          'myLike',
          'myLike.userId = :viewerUserId',
          { viewerUserId: viewerUser.id },
        )
        .loadRelationCountAndMap('post.likesCount', 'post.like')
        .addSelect((subQuery) => {
          return subQuery
            .select('COUNT(comment.id)', 'count')
            .from(Comment, 'comment')
            .where('comment.postId = post.id')
            .andWhere('comment.parentId IS NULL');
        }, 'commentsCount')
        .where('post.isSNS = :isSNS', { isSNS: true })
        .andWhere('post.userId = :targetUserId', { targetUserId });

      const results = await queryBuilder
        .orderBy('post.createdAt', 'DESC')
        .offset(offset)
        .limit(perPage)
        .getRawAndEntities();

      const finalResult = results.entities.map((post, index) => {
        const raw = results.raw[index];
        const isLiked = post.like.length > 0;
        const transformedPost = this.transformPost(post);

        return {
          ...transformedPost,
          user: post.user,
          isLiked,
          commentsCount: Number(raw.commentsCount),
          likesCount: (post as any).likesCount,
        };
      });

      return finalResult;
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        '특정 사용자의 SNS 피드를 가져오는 도중 에러가 발생했습니다.',
      );
    }
  }
}
