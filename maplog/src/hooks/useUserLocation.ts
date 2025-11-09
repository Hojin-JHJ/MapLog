import {useCallback, useEffect, useState} from 'react';
import {LatLng} from 'react-native-maps';
import Geolocation from '@react-native-community/geolocation';
import useAppState from './useAppState';

function useUserLocation() {
  const [userLocation, setUserLocation] = useState<LatLng>({
    latitude: 35.1273,
    longitude: 129.0465,
  });
  const [isUserLocationError, setIsUserLocationError] = useState(false);
  const {isComeback} = useAppState();

  const fetchLocation = useCallback(() => {
    Geolocation.getCurrentPosition(
      info => {
        setUserLocation(info.coords);
        setIsUserLocationError(false);
      },
      () => {
        setIsUserLocationError(true);
      },
      {
        enableHighAccuracy: true,
      },
    );
  }, []);

  useEffect(() => {
    fetchLocation();
  }, [fetchLocation]);

  useEffect(() => {
    if (isComeback) {
      fetchLocation();
    }
  }, [isComeback, fetchLocation]);

  return {userLocation, isUserLocationError};
}

export default useUserLocation;
