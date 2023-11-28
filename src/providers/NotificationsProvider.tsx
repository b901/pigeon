import React, { createContext, useContext, useEffect } from 'react';
import notifee, { EventType } from '@notifee/react-native';
import { Platform } from 'react-native';
import messaging from '@react-native-firebase/messaging';
import usePermissions from '~hooks/usePermissions';
import useSocket from '~hooks/useSocket';
import useInitializeServerHandshake from '~hooks/useInitializeServerHandshake';

const NotificationsContext = createContext(null);

const NotificationsProvider: React.FC<any> = ({ children }) => {
  usePermissions();
  const { clientDidForServer } = useInitializeServerHandshake();
  const { connectSocket } = useSocket();

  // TODO: registracija notifikacija i listener-a.
  // TODO: Hendlovanje poruka koristeci ideju iz ClientConnectionProvider-a.

  useEffect(() => {
    if (clientDidForServer) {
      messaging()
        .getToken()
        .then(pushNotificationsToken => {
          const connectionQuery = {
            query: {
              clientDidForServer,
              pushNotificationsToken,
            },
          };
          connectSocket(connectionQuery, true);
        });

      // If using other push notification providers (ie Amazon SNS, etc)
      // you may need to get the APNs token instead for iOS:
      // if(Platform.OS == 'ios') { messaging().getAPNSToken().then(token => { return saveTokenToDatabase(token); }); }
    }

    return messaging().onTokenRefresh(pushNotificationsToken => {
      const connectionQuery = {
        query: {
          clientDidForServer,
          pushNotificationsToken,
        },
      };
      connectSocket(connectionQuery, true);
    });

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clientDidForServer]);

  useEffect(() => {
    const onForegroundMessageListener = messaging().onMessage(
      async remoteMessage => {
        console.log(`remoteMessage - ${Platform.OS}:`, remoteMessage);
      },
    );

    messaging().setBackgroundMessageHandler(async remoteMessage => {
      console.log('Message handled in the background!', remoteMessage);
      const message = remoteMessage.data?.message;
      const messageTitle = remoteMessage.data?.messageTitle.toString();
      const messageSubtitle = remoteMessage.data?.messageSubtitle.toString();

      let parsedMessage;
      if (typeof message === 'string') {
        parsedMessage = JSON.parse(message);
      }

      const channelId = await notifee.createChannel({
        id: 'default',
        name: 'Default Channel',
      });

      await notifee.displayNotification({
        title: messageTitle,
        subtitle: messageSubtitle,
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

    notifee.onBackgroundEvent(async ({ type, detail }) => {
      const { notification } = detail;

      if (type === EventType.PRESS) {
        // Remove the notification
        await notifee.cancelNotification(notification.id);
      }
    });

    return onForegroundMessageListener;
  }, []);

  return (
    <NotificationsContext.Provider value={null}>
      {children}
    </NotificationsContext.Provider>
  );
};

export const useNotifications = () => useContext(NotificationsContext);

export default NotificationsProvider;
