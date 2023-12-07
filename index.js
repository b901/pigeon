// @ts-ignore
import { TextDecoder, TextEncoder } from 'text-encoding';
import 'react-native-get-random-values';

global.TextEncoder = global.TextEncoder || TextEncoder;
global.TextDecoder = global.TextDecoder || TextDecoder;

import { AppRegistry, Platform } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import messaging from '@react-native-firebase/messaging';
import notifee, { EventType } from '@notifee/react-native';

notifee.onBackgroundEvent(async ({ type, detail }) => {
  // Hendluje kada se klikom na notifikaciju dok je aplikacija u pozadini otvara aplikacija na Androidu.
  // Za iOS, pogledati onForegroundEvent => EventType.PRESS
  const { notification } = detail;

  if (type === EventType.PRESS) {
    if (Platform.OS === 'android') {
      const initialNotification = await notifee.getInitialNotification();
      console.log('Initial Notification:', initialNotification?.notification);
    }

    // await notifee.cancelNotification(notification.id);
  }
});

messaging().setBackgroundMessageHandler(async remoteMessage => {
  // Hendluje prijem push notifikacija u pozadini, sluzi da prikaze baner push notifikacije preko notifee.
  const parsedPayload = JSON.parse(remoteMessage.data?.payload);
  const title = parsedPayload.title;
  const subtitle = parsedPayload.subtitle;
  const pnMessageType = remoteMessage.data?.messageType;

  console.log('remoteMessage', remoteMessage);

  const channelId = await notifee.createChannel({
    id: 'default',
    name: 'Default Channel',
  });

  await notifee.displayNotification({
    title,
    subtitle,
    data: { messageType: pnMessageType },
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

AppRegistry.registerComponent(appName, () => App);
