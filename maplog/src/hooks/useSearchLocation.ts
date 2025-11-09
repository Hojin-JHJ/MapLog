import axios from 'axios';
import {useEffect, useRef, useState} from 'react';
import Config from 'react-native-config';
import {LatLng} from 'react-native-maps';

type Meta = {
  total_count: number;
  pageable_count: number;
  is_end: boolean;
  same_name: {
    region: string[];
    keyword: string;
    selected_region: string;
  };
};

export type RegionInfo = {
  address_name: string;
  category_group_code: string;
  category_group_name: string;
  category_name: string;
  distance: string;
  id: string;
  phone: string;
  place_name: string;
  place_url: string;
  road_address_name: string;
  x: string;
  y: string;
};

type RegionResponse = {
  meta: Meta;
  documents: RegionInfo[];
};

const fetchRegionInfo = async (
  keyword: string,
  location: LatLng,
  pageParam: number,
  setRegionInfo: React.Dispatch<React.SetStateAction<RegionInfo[]>>,
  setHasNextPage: React.Dispatch<React.SetStateAction<boolean>>,
) => {
  if (!keyword.trim()) {
    setRegionInfo([]);
    setHasNextPage(false);
    return;
  }

  try {
    const {data} = await axios.get<RegionResponse>(
      `https://dapi.kakao.com/v2/local/search/keyword.json?query=${keyword}&y=${location.latitude}&x=${location.longitude}&page=${pageParam}`,
      {
        headers: {
          Authorization: `KakaoAK ${Config.KAKAO_REST_API_KEY}`,
        },
      },
    );

    setHasNextPage(!data.meta.is_end);

    setRegionInfo(data.documents);
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      console.error('KAKAO API FAILED! STATUS:', error.response.status);
      console.error('Response Data:', error.response.data);
    } else if (error instanceof Error) {
      console.error('API Request Error:', error.message);
    } else {
      console.error('Unknown Error during API call');
    }
  }
};

function useSearchLocation(keyword: string, location: LatLng) {
  const [regionInfo, setRegionInfo] = useState<RegionInfo[]>([]);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [pageParam, setPageParam] = useState(1);

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const fetchNextPage = () => {
    setPageParam(prev => prev + 1);
  };

  const fetchPrevPage = () => {
    setPageParam(prev => prev - 1);
  };

  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    if (keyword.trim() !== '') {
      timeoutRef.current = setTimeout(() => {
        fetchRegionInfo(keyword, location, 1, setRegionInfo, setHasNextPage);
        setPageParam(1);
      }, 500);
    } else {
      setRegionInfo([]);
      setPageParam(1);
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [keyword, location]);

  useEffect(() => {
    if (pageParam > 1 && keyword.trim() !== '') {
      fetchRegionInfo(
        keyword,
        location,
        pageParam,
        setRegionInfo,
        setHasNextPage,
      );
    }
  }, [pageParam]);

  return {regionInfo, pageParam, fetchNextPage, fetchPrevPage, hasNextPage};
}

export default useSearchLocation;
