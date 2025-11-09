import {Recommendation} from '@/types/domain';
import axiosInstance from './axios';

export async function getLatestRecommendations(): Promise<Recommendation[]> {
  const {data} = await axiosInstance.get('/recommendation/latest');
  return data;
}

export async function generateNewRecommendations(): Promise<Recommendation[]> {
  const {data} = await axiosInstance.post('/recommendation');
  return data;
}

export async function getRecommendationHistory(): Promise<Recommendation[]> {
  const {data} = await axiosInstance.get('/recommendation/history');
  return data;
}
