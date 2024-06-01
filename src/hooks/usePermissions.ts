import { useEffect } from 'react';
import { Platform } from 'react-native';
import messaging from '@react-native-firebase/messaging';
import {
  request,
  requestMultiple,
  PERMISSIONS,
} from 'react-native-permissions';

const usePermissions = () => {
  const requestPermissions = async () => {
    try {
      if (Platform.OS === 'ios') {
        await messaging().requestPermission();
        await request(PERMISSIONS.IOS.CAMERA);
      } else {
        await requestMultiple([
          PERMISSIONS.ANDROID.CAMERA,
          PERMISSIONS.ANDROID.POST_NOTIFICATIONS,
          PERMISSIONS.ANDROID.READ_CONTACTS,
          PERMISSIONS.ANDROID.RECORD_AUDIO,
        ]);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    requestPermissions();
  }, []);
};

export default usePermissions;
