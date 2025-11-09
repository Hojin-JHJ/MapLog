import {Post, Profile} from '@/types/domain';
import axiosInstance from './axios';

async function getSNSPost(id: number): Promise<Post> {
  const {data} = await axiosInstance.get(`/SNS/post/${id}`);
  return data;
}

async function getSNSPosts(
  page = 1,
  q?: string,
  tctiFilter?: string,
): Promise<Post[]> {
  const {data} = await axiosInstance.get(
    `/SNS/posts?page=${page}${q ? `&q=${q}` : ''}${
      tctiFilter ? `&tctiFilter=${tctiFilter}` : ''
    }`,
  );
  return data;
}

export async function getSNSProfile(userId: number): Promise<Profile> {
  const {data} = await axiosInstance.get(`/auth/profile/${userId}`);
  return data;
}

export async function getSNSUserPosts(
  targetUserId: number,
  page: number = 1,
): Promise<Post[]> {
  const {data} = await axiosInstance.get(
    `/SNS/posts/${targetUserId}?page=${page}`,
  );
  return data;
}

export {getSNSPost, getSNSPosts};
