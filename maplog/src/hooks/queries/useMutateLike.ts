import {useMutation, useQueryClient} from '@tanstack/react-query';
import {likePost, unlikePost} from '@/api/like';
import {queryKeys} from '@/constants/keys';
import {Post} from '@/types/domain';

function useMutateLike() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (post: Post) => {
      return post.isLiked ? unlikePost(post.id) : likePost(post.id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: [queryKeys.POST]});
    },
  });
}

export default useMutateLike;
