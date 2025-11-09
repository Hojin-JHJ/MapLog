import {useMutation} from '@tanstack/react-query';
import {updateTcti} from '@/api/tcti';
import queryClient from '@/api/queryClient';
import {queryKeys} from '@/constants/keys';
import {UseMutationCustomOptions} from '@/types/api';

function useTCTI(mutationOptions?: UseMutationCustomOptions) {
  const mutation = useMutation({
    mutationFn: updateTcti,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [queryKeys.AUTH, queryKeys.GET_PROFILE],
      });
    },
    ...mutationOptions,
  });

  return mutation;
}

export default useTCTI;
