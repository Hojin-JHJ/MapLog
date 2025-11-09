import {Gender, Profile} from '@/types/domain';
import axiosInstance from './axios';
import {MarkerColor} from '@/constants/marker';

type RequsetUser = {
  email: string;
  password: string;
  nickname?: string;
  age?: number;
  gender?: Gender | null;
  address?: string;
};

async function postSignup(body: RequsetUser): Promise<void> {
  await axiosInstance.post('/auth/signup', body);
}

export type ResponseToken = {
  accessToken: string;
  refreshToken: string;
  kakaoAccessToken?: string;
};

async function postLogin({
  email,
  password,
}: RequsetUser): Promise<ResponseToken> {
  const {data} = await axiosInstance.post('/auth/signin', {
    email,
    password,
  });

  return data;
}

async function kakaoLogin(token: string): Promise<ResponseToken> {
  const {data} = await axiosInstance.post('/auth/oauth/kakao', {token});

  return data;
}

async function getProfile(): Promise<Profile> {
  const {data} = await axiosInstance.get('/auth/me');

  return data;
}

async function getAccessToken(): Promise<ResponseToken> {
  const {data} = await axiosInstance.get('/auth/refresh');

  return data;
}

export type LogoutToken = {
  token: string;
};

async function logout(token: LogoutToken) {
  await axiosInstance.post('/auth/logout', token);
}

type RequestProfile = Pick<
  Profile,
  'nickname' | 'imageUri' | 'age' | 'gender' | 'address'
>;

async function editProfile(body: RequestProfile): Promise<Profile> {
  const {data} = await axiosInstance.patch('/auth/me', body);

  return data;
}

async function deleteUser(): Promise<void> {
  await axiosInstance.delete('/auth/me');
}

type CategoryUpdate = Record<MarkerColor, string>;

export async function updateCategory(
  categories: CategoryUpdate,
): Promise<Profile> {
  const {data} = await axiosInstance.patch('/auth/category', categories);
  return data;
}

export {
  postSignup,
  postLogin,
  deleteUser,
  getProfile,
  getAccessToken,
  logout,
  editProfile,
  kakaoLogin,
};
