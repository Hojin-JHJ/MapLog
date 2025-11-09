import {getEncryptStorage} from '@/utils/encryptStorage';
import axios from 'axios';
import {Platform} from 'react-native';

export const baseUrls = {
  // android: 'http://172.20.10.2:3030',
  // android: 'http://10.0.2.2:3030',

  android: 'http://localhost:3030',
  ios: 'http://localhost:3030',
};

const axiosInstance = axios.create({
  baseURL: Platform.OS === 'android' ? baseUrls.android : baseUrls.ios,
});

axiosInstance.interceptors.request.use(
  async config => {
    const token = await getEncryptStorage('refreshToken');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  error => {
    return Promise.reject(error);
  },
);

export default axiosInstance;
