import {useMutation} from '@tanstack/react-query';
import {deleteComment} from '@/api/comment';
import {queryKeys} from '@/constants/keys';
import {UseMutationCustomOptions} from '@/types/api';
import queryClient from '@/api/queryClient';

interface DeleteCommentVariables {
  commentId: number;
  postId: number;
}

function useMutateDeleteComment(mutationOptions?: UseMutationCustomOptions) {
  return useMutation({
    mutationFn: ({commentId}: DeleteCommentVariables) =>
      deleteComment(commentId),
    onSuccess: (_, {postId}) => {
      queryClient.invalidateQueries({
        queryKey: [queryKeys.GET_COMMENTS, postId],
      });
    },
    ...mutationOptions,
  });
}

export default useMutateDeleteComment;
