import notifee, { EventType } from '@notifee/react-native';
import { Platform } from 'react-native';
import {
  ASYNC_STORAGE_KEYS,
  PUSH_NOTIFICATIONS_MESSAGE_TYPES,
} from './src/constants/keys';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SCREENS from './src/constants/screens';
import messaging from '@react-native-firebase/messaging';

const initPushNotificationHandlers = () => {
  notifee.onBackgroundEvent(async ({ type, detail }) => {
    // Hendluje kada se klikom na notifikaciju dok je aplikacija u pozadini otvara aplikacija na Androidu.
    // Za iOS, pogledati onForegroundEvent => EventType.PRESS
    const { notification } = detail;

    if (type === EventType.PRESS) {
      if (Platform.OS === 'android') {
        const initialNotification = await notifee.getInitialNotification();
        if (
          initialNotification.notification.data.messageType ===
          PUSH_NOTIFICATIONS_MESSAGE_TYPES.NEW_CONNECTION
        ) {
          await AsyncStorage.setItem(
            ASYNC_STORAGE_KEYS.PENDING_NAVIGATION_PARAMS,
            JSON.stringify({
              screen: SCREENS.HOME,
              params: {
                triggerGetNewAcceptedConnections: true,
              },
            }),
          );
        }
      }

      await notifee.cancelNotification(notification.id);
    }
  });

  messaging().setBackgroundMessageHandler(async remoteMessage => {
    // Hendluje prijem push notifikacija u pozadini, sluzi da prikaze baner push notifikacije preko notifee.
    const title = remoteMessage.notification.title;
    const subtitle = remoteMessage.notification.body;
    const messageType = remoteMessage.data.messageType;

    const channelId = await notifee.createChannel({
      id: 'default',
      name: 'Default Channel',
    });

    await notifee.displayNotification({
      title,
      subtitle,
      data: { messageType },
      android:
        Platform.OS === 'android'
          ? {
              channelId,
              pressAction: {
                id: 'default',
              },
            }
          : undefined,
    });
  });
};

export default initPushNotificationHandlers;
