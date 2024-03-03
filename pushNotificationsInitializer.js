import {
  ASYNC_STORAGE_KEYS,
  PUSH_NOTIFICATIONS_MESSAGE_TYPES,
} from './src/constants/keys';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SCREENS from './src/constants/screens';
import messaging from '@react-native-firebase/messaging';

const handleNotificationPress = async () => {
  await AsyncStorage.setItem(
    ASYNC_STORAGE_KEYS.PENDING_NAVIGATION_PARAMS,
    JSON.stringify({
      screen: SCREENS.HOME,
      params: {
        triggerGetNewAcceptedConnections: true,
      },
    }),
  );
};

const initPushNotificationHandlers = () => {
  messaging().setBackgroundMessageHandler(async remoteMessage => {
    const messageType = remoteMessage.data.messageType;

    if (messageType === PUSH_NOTIFICATIONS_MESSAGE_TYPES.NEW_CONNECTION) {
      await handleNotificationPress();
    }
  });
};

export default initPushNotificationHandlers;
