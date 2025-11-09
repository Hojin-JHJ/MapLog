import {useMutation, useQueryClient} from '@tanstack/react-query';
import {createComment} from '@/api/comment';
import {queryKeys} from '@/constants/keys';

function useMutateCreateComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createComment,
    onSuccess: newComment => {
      queryClient.invalidateQueries({
        queryKey: [queryKeys.GET_COMMENTS, newComment.post.id],
      });
      queryClient.invalidateQueries({
        queryKey: [queryKeys.POST, queryKeys.GET_SNS_POST, newComment.post.id],
      });
    },
  });
}

export default useMutateCreateComment;
