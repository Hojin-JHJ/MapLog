import {
  InfiniteData,
  QueryKey,
  useInfiniteQuery,
  UseInfiniteQueryOptions,
} from '@tanstack/react-query';
import {getSNSUserPosts} from '@/api/sns';
import {queryKeys} from '@/constants/keys';
import {AxiosError} from 'axios';
import {Post} from '@/types/domain';

function useGetSNSUserPosts(
  userId: number,
  options?: UseInfiniteQueryOptions<
    Post[],
    AxiosError,
    InfiniteData<Post[], number>,
    QueryKey,
    number
  >,
) {
  return useInfiniteQuery({
    queryKey: [queryKeys.POST, 'userPosts', userId],
    queryFn: ({pageParam}) => getSNSUserPosts(userId, pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      return lastPage.length === 10 ? allPages.length + 1 : undefined;
    },
    enabled: !!userId,
    ...options,
  });
}

export default useGetSNSUserPosts;
