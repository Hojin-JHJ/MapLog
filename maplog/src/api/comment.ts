import {Comment} from '@/types/domain';
import axiosInstance from './axios';

async function getComments(postId: number): Promise<Comment[]> {
  const {data} = await axiosInstance.get(`/posts/${postId}/comments`);
  return data;
}

interface RequestCreateComment {
  postId: number;
  content: string;
  parentId?: number;
}

async function createComment({
  postId,
  content,
  parentId,
}: RequestCreateComment): Promise<Comment> {
  const {data} = await axiosInstance.post(`/posts/${postId}/comments`, {
    content,
    parentId,
  });
  return data;
}

interface RequestUpdateComment {
  commentId: number;
  content: string;
}

async function updateComment({
  commentId,
  content,
}: RequestUpdateComment): Promise<Comment> {
  const {data} = await axiosInstance.patch(`/comments/${commentId}`, {content});
  return data;
}

async function deleteComment(commentId: number): Promise<void> {
  await axiosInstance.delete(`/comments/${commentId}`);
}

export {getComments, createComment, updateComment, deleteComment};
