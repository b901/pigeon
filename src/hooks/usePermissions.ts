import { useEffect } from 'react';
import { PermissionsAndroid, Platform } from 'react-native';
import messaging from '@react-native-firebase/messaging';

const usePermissions = () => {
  // TODO: Dodati i za kameru.

  const requestNotificationsPermissions = async () => {
    try {
      if (Platform.OS === 'ios') {
        await messaging().requestPermission();
      } else {
        await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
        );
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
