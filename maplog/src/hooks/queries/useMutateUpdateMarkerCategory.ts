import {useMutation, useQueryClient} from '@tanstack/react-query';
import {ResponseError, UseMutationCustomOptions} from '@/types/api';
import {queryKeys} from '@/constants/keys';
import {updateCategory} from '@/api/auth';
import {Profile} from '@/types/domain';

export type MarkerColor = 'red' | 'yellow' | 'blue' | 'green' | 'purple';
type CategoryUpdate = Record<MarkerColor, string>;

function useMutateUpdateMarkerCategory(
  options?: UseMutationCustomOptions<Profile, CategoryUpdate>,
) {
  const queryClient = useQueryClient();

  return useMutation<Profile, ResponseError, CategoryUpdate>({
    mutationFn: (categories: CategoryUpdate) => updateCategory(categories),
    onSuccess: newProfile => {
      queryClient.setQueryData(
        [queryKeys.AUTH, queryKeys.GET_PROFILE],
        newProfile,
      );
    },
    ...options,
  });
}

export default useMutateUpdateMarkerCategory;
