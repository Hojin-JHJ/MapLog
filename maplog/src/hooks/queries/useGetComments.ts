import {useQuery} from '@tanstack/react-query';
import {getComments} from '@/api/comment';
import {queryKeys} from '@/constants/keys';
import {UseQueryCustomOptions} from '@/types/api';
import {Comment} from '@/types/domain';

function useGetComments(
  postId: number,
  queryOptions?: UseQueryCustomOptions<Comment[]>,
) {
  return useQuery({
    queryFn: () => getComments(postId),
    queryKey: [queryKeys.GET_COMMENTS, postId],
    enabled: Boolean(postId),
    ...queryOptions,
  });
}

export default useGetComments;
