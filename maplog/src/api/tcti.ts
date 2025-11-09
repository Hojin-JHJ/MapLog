import {Profile} from '@/types/domain';
import axiosInstance from './axios';

interface UpdateTctiRequest {
  indoor: number;
  solo: number;
  plan: number;
  exploration: number;
}

async function updateTcti(body: UpdateTctiRequest): Promise<Profile> {
  const {data} = await axiosInstance.post('/tcti', body);
  return data;
}

export {updateTcti};
