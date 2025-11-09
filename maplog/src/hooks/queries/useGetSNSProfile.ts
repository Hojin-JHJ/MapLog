import {useQuery} from '@tanstack/react-query';
import {getSNSProfile} from '@/api/sns';
import {queryKeys} from '@/constants/keys';
import {Profile} from '@/types/domain';
import {ResponseError, UseQueryCustomOptions} from '@/types/api';

function useGetSNSProfile(
  userId: number,
  options?: UseQueryCustomOptions<Profile>,
) {
  return useQuery<Profile, ResponseError>({
    queryKey: [queryKeys.GET_SNS_USER, 'snsProfile', userId],
    queryFn: () => getSNSProfile(userId),
    enabled: !!userId,
    staleTime: Infinity,
    ...options,
  });
}

export default useGetSNSProfile;
