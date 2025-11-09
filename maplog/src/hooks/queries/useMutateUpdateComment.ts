import {useMutation} from '@tanstack/react-query';
import {updateComment} from '@/api/comment';
import queryClient from '@/api/queryClient';
import {queryKeys} from '@/constants/keys';
import {UseMutationCustomOptions} from '@/types/api';

interface UpdateCommentVariables {
  commentId: number;
  content: string;
  postId: number;
}

function useMutateUpdateComment(mutationOptions?: UseMutationCustomOptions) {
  return useMutation({
    mutationFn: ({commentId, content}: UpdateCommentVariables) =>
      updateComment({commentId, content}),
    onSuccess: (_, {postId}) => {
      queryClient.invalidateQueries({
        queryKey: [queryKeys.GET_COMMENTS, postId],
      });
    },
    ...mutationOptions,
  });
}

export default useMutateUpdateComment;
