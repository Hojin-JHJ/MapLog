import {Alert, Linking, Platform} from 'react-native';
import {check, PERMISSIONS, request, RESULTS} from 'react-native-permissions';

import {alerts} from '@/constants/messages';

type PermissionType = 'LOCATION' | 'PHOTO';

const androidPermissions = {
  LOCATION: PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
  PHOTO: PERMISSIONS.ANDROID.READ_MEDIA_IMAGES,
};

const iosPermissions = {
  LOCATION: PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
  PHOTO: PERMISSIONS.IOS.PHOTO_LIBRARY,
};

function usePermission() {
  const checkAndRequestPermission = async (
    type: PermissionType,
  ): Promise<boolean> => {
    const isAndroid = Platform.OS === 'android';
    const permissionOS = isAndroid ? androidPermissions : iosPermissions;
    const checked = await check(permissionOS[type]);

    const showPermissionAlert = () => {
      Alert.alert(
        alerts[`${type}_PERMISSION`].TITLE,
        alerts[`${type}_PERMISSION`].DESCRIPTION,
        [
          {text: '설정하기', onPress: () => Linking.openSettings()},
          {text: '취소', style: 'cancel'},
        ],
      );
    };

    switch (checked) {
      case RESULTS.GRANTED:
      case RESULTS.LIMITED:
        return true;

      case RESULTS.DENIED:
        const requestStatus = await request(permissionOS[type]);
        if (
          requestStatus === RESULTS.GRANTED ||
          requestStatus === RESULTS.LIMITED
        ) {
          return true;
        }
        break;

      case RESULTS.BLOCKED:
      case RESULTS.UNAVAILABLE:
        showPermissionAlert();
        break;
    }
    return false;
  };
  return {checkAndRequestPermission};
}

export default usePermission;
