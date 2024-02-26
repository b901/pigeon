import { useEffect } from 'react';
import { Platform } from 'react-native';
import messaging from '@react-native-firebase/messaging';
import { request, PERMISSIONS } from 'react-native-permissions';

const usePermissions = () => {
  const requestNotificationsPermissions = async () => {
    try {
      if (Platform.OS === 'ios') {
        await messaging().requestPermission();
        await request(PERMISSIONS.IOS.CAMERA);
      } else {
        await request(PERMISSIONS.ANDROID.CAMERA);
        await request(PERMISSIONS.ANDROID.POST_NOTIFICATIONS);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    requestNotificationsPermissions();
  }, []);
};

export default usePermissions;
