import { useEffect } from 'react';
import { Platform } from 'react-native';
import messaging from '@react-native-firebase/messaging';
import { request, PERMISSIONS } from 'react-native-permissions';

const usePermissions = () => {
  const requestPermissions = async () => {
    try {
      if (Platform.OS === 'ios') {
        await messaging().requestPermission();
        await request(PERMISSIONS.IOS.CAMERA);
      } else {
        await request(PERMISSIONS.ANDROID.CAMERA);
        await request(PERMISSIONS.ANDROID.POST_NOTIFICATIONS);
        await request(PERMISSIONS.ANDROID.READ_CONTACTS);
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
