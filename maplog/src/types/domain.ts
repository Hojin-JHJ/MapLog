interface ImageUri {
  id?: number;
  uri: string;
}

interface Marker {
  id: number;
  latitude: number;
  longitude: number;
  color: string;
  score: number;
}

interface Post extends Marker {
  title: string;
  address: string;
  date: Date | string;
  description: string;
  imageUris: ImageUri[];
  isFavorite?: boolean;
  isSNS: boolean;
  user?: Profile;
  isLiked?: boolean;
  likesCount?: number;
  commentsCount?: number;
  comment?: Comment[];
}

export type Gender = 'male' | 'female';

interface Profile {
  id: number;
  email: string;
  nickname: string | null;
  imageUri: string | null;
  loginType: 'email' | 'kakao';
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  age: number | null;
  gender: Gender | null;
  address: string | null;
  tcti: TctiResult | null;
  red: string;
  yellow: string;
  blue: string;
  green: string;
  purple: string;
}

interface CommentUser {
  id: number;
  nickname: string;
  imageUri: string | null;
}

interface Comment {
  id: number;
  content: string;
  createdAt: string;
  updatedAt: string;
  user: CommentUser;
  post: Post;
  children?: Comment[];
  parent?: Comment | null;
}

interface TctiResult {
  indoor: number;
  solo: number;
  plan: number;
  exploration: number;
  result: string;
}

interface Recommendation {
  id: number;
  name: string;
  description: string;
  reason: string;
  address: string | null;
  createdAt?: Date;
  latitude?: number | null;
  longitude?: number | null;
  imageUrl?: string | null;
}

export type {
  ImageUri,
  Marker,
  Post,
  Profile,
  CommentUser,
  Comment,
  TctiResult,
  Recommendation,
};
