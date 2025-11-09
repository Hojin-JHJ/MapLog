import {useQuery} from '@tanstack/react-query';
import {getSNSPost} from '@/api/sns';
import {queryKeys} from '@/constants/keys';
import {UseQueryCustomOptions} from '@/types/api';
import {Post} from '@/types/domain';

function useGetSNSPost(
  id?: number,
  queryOptions?: UseQueryCustomOptions<Post>,
) {
  return useQuery({
    queryFn: () => getSNSPost(Number(id)),
    queryKey: [queryKeys.POST, 'getSNSPost', id],
    enabled: Boolean(id),
    ...queryOptions,
  });
}

export default useGetSNSPost;
