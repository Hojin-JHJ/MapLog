import {useMutation, useQueryClient} from '@tanstack/react-query';
import {deleteUser} from '@/api/auth';
import {queryKeys, storageKeys} from '@/constants/keys';
import {removeEncryptStorage} from '@/utils/encryptStorage';
import {removeHeader} from '@/utils/header';
import {UseMutationCustomOptions} from '@/types/api';

function useMutateDeleteUser(mutationOptions?: UseMutationCustomOptions) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteUser,
    onSuccess: async () => {
      removeHeader('Authorization');
      await removeEncryptStorage(storageKeys.REFRESH_TOKEN);

      queryClient.resetQueries({queryKey: [queryKeys.AUTH]});
      queryClient.clear();
    },
    ...mutationOptions,
  });
}

export default useMutateDeleteUser;
