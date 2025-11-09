import {useEffect} from 'react';
import {MutationFunction, useMutation, useQuery} from '@tanstack/react-query';
import {
  editProfile,
  getAccessToken,
  getProfile,
  kakaoLogin,
  logout,
  LogoutToken,
  postLogin,
  postSignup,
  ResponseToken,
} from '@/api/auth';
import queryClient from '@/api/queryClient';
import {queryKeys, storageKeys} from '@/constants/keys';
import {numbers} from '@/constants/numbers';
import {UseMutationCustomOptions, UseQueryCustomOptions} from '@/types/api';
import {Profile} from '@/types/domain';
import {
  getEncryptStorage,
  removeEncryptStorage,
  setEncryptStorage,
} from '@/utils/encryptStorage';
import {removeHeader, setHeader} from '@/utils/header';
import CookieManager from '@react-native-cookies/cookies';

function useSignup(mutationOptions?: UseMutationCustomOptions) {
  return useMutation({
    mutationFn: postSignup,
    throwOnError: error => Number(error.response?.status) >= 500,
    ...mutationOptions,
  });
}

function useLogin<T>(
  loginAPI: MutationFunction<ResponseToken, T>,
  mutationOptions?: UseMutationCustomOptions,
) {
  return useMutation({
    mutationFn: loginAPI,
    onSuccess: async ({accessToken, refreshToken, kakaoAccessToken}) => {
      setHeader('Authorization', `Bearer ${accessToken}`);
      await setEncryptStorage(storageKeys.REFRESH_TOKEN, refreshToken);

      if (kakaoAccessToken) {
        await setEncryptStorage(
          storageKeys.KAKAO_ACCESS_TOKEN,
          kakaoAccessToken,
        );
      }

      queryClient.fetchQuery({
        queryKey: [queryKeys.AUTH, queryKeys.GET_ACCESS_TOKEN],
      });
    },
    throwOnError: error => Number(error.response?.status) >= 500,
    ...mutationOptions,
  });
}

function useEmailLogin(mutationOptions?: UseMutationCustomOptions) {
  return useLogin(postLogin, mutationOptions);
}

function useKakaoLogin(mutationOptions?: UseMutationCustomOptions) {
  return useLogin(kakaoLogin, mutationOptions);
}

function useGetRefreshToken() {
  const {data, isSuccess, isError} = useQuery({
    queryKey: [queryKeys.AUTH, queryKeys.GET_ACCESS_TOKEN],
    queryFn: getAccessToken,
    staleTime: numbers.ACCESS_TOKEN_REFRESH_TIME,
    refetchInterval: numbers.ACCESS_TOKEN_REFRESH_TIME,
  });

  useEffect(() => {
    (async () => {
      if (isSuccess) {
        setHeader('Authorization', `Bearer ${data.accessToken}`);
        await setEncryptStorage(storageKeys.REFRESH_TOKEN, data.refreshToken);
      }
    })();
  }, [isSuccess]);

  useEffect(() => {
    (async () => {
      if (isError) {
        removeHeader('Authorization');
        await removeEncryptStorage(storageKeys.REFRESH_TOKEN);
      }
    })();
  }, [isError]);

  return {isSuccess, isError};
}

const getKakaoAccessToken = async (): Promise<string | null> => {
  try {
    const token = await getEncryptStorage(storageKeys.KAKAO_ACCESS_TOKEN);
    return token as string | null;
  } catch (error) {
    console.error('저장소에서 카카오 Access Token 획득 실패:', error);
    return null;
  }
};

function useGetProfile(queryOptions?: UseQueryCustomOptions<Profile>) {
  return useQuery({
    queryFn: getProfile,
    queryKey: [queryKeys.AUTH, queryKeys.GET_PROFILE],
    ...queryOptions,
  });
}

const clearWebViewStorage = async () => {
  try {
    await CookieManager.clearAll(true);
  } catch (error) {
    console.error(error);
  }
};

function useLogout(
  logoutAPI: MutationFunction<void, LogoutToken>,
  mutationOptions?: UseMutationCustomOptions,
) {
  return useMutation({
    mutationFn: logoutAPI,
    onSuccess: async () => {
      removeHeader('Authorization');
      await removeEncryptStorage(storageKeys.REFRESH_TOKEN);
      await removeEncryptStorage(storageKeys.KAKAO_ACCESS_TOKEN);
      await clearWebViewStorage();
      queryClient.resetQueries({queryKey: [queryKeys.AUTH]});
      queryClient.clear();
    },
    throwOnError: error => Number(error.response?.status) >= 500,
    ...mutationOptions,
  });
}

function useUpdateProfile(mutationOptions?: UseMutationCustomOptions) {
  return useMutation({
    mutationFn: editProfile,
    onSuccess: newProfile => {
      queryClient.invalidateQueries({
        queryKey: [queryKeys.AUTH, queryKeys.GET_PROFILE],
      });
    },
    ...mutationOptions,
  });
}

function useAuth() {
  const signupMutation = useSignup();
  const loginMutation = useEmailLogin();
  const kakaoLoginMutation = useKakaoLogin();
  const refreshTokenQuery = useGetRefreshToken();
  const {data, isSuccess: isLogin} = useGetProfile({
    enabled: refreshTokenQuery.isSuccess,
  });
  const logoutMutation = useLogout(logout);
  const profileMutation = useUpdateProfile();

  return {
    auth: {
      id: data?.id ?? null,
      nickname: data?.nickname || '',
      email: data?.email || '',
      imageUri: data?.imageUri || '',
      age: data?.age ?? null,
      gender: data?.gender ?? null,
      address: data?.address || '',
      tcti: data?.tcti ?? null,
      red: data?.red || '',
      yellow: data?.yellow || '',
      blue: data?.blue || '',
      green: data?.green || '',
      purple: data?.purple || '',
      loginType: data?.loginType || 'email',
    },
    profile: data,
    signupMutation,
    loginMutation,
    kakaoLoginMutation,
    isLogin,
    logoutMutation,
    profileMutation,
    getKakaoAccessToken,
  };
}

export default useAuth;
