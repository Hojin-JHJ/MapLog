import {useQuery, useMutation, useQueryClient} from '@tanstack/react-query';
import {Recommendation} from '@/types/domain';
import {
  ResponseError,
  UseMutationCustomOptions,
  UseQueryCustomOptions,
} from '@/types/api';
import {
  getLatestRecommendations,
  generateNewRecommendations,
  getRecommendationHistory,
} from '@/api/recommendation';
import {queryKeys} from '@/constants/keys';

const recommendationQueryKeys = {
  all: [queryKeys.RECOMMENDATION] as const,
  latest: () => [...recommendationQueryKeys.all, 'latest'] as const,
  history: () => [...recommendationQueryKeys.all, 'history'] as const,
};

function useGetLatestRecommendation(
  options?: UseQueryCustomOptions<Recommendation[]>,
) {
  return useQuery({
    queryKey: recommendationQueryKeys.latest(),
    queryFn: getLatestRecommendations,
    ...options,
  });
}
function useGenerateRecommendation(
  options?: UseMutationCustomOptions<Recommendation[], void>,
) {
  const queryClient = useQueryClient();
  return useMutation<Recommendation[], ResponseError, void>({
    mutationFn: generateNewRecommendations,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: recommendationQueryKeys.latest(),
      });
      queryClient.invalidateQueries({
        queryKey: recommendationQueryKeys.history(),
      });
    },
    ...options,
  });
}

function useGetRecommendationHistory(
  options?: UseQueryCustomOptions<Recommendation[]>,
) {
  return useQuery({
    queryKey: recommendationQueryKeys.history(),
    queryFn: getRecommendationHistory,
    ...options,
  });
}

export {
  useGetLatestRecommendation,
  useGenerateRecommendation,
  useGetRecommendationHistory,
};
