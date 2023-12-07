import React, { createContext, useContext, useEffect } from 'react';
import notifee, { EventType } from '@notifee/react-native';
import { Platform } from 'react-native';
import messaging from '@react-native-firebase/messaging';
import usePermissions from '~hooks/usePermissions';
import useInitializeServerHandshake from '~hooks/useInitializeServerHandshake';
import {
  PUSH_NOTIFICATIONS_MESSAGE_TYPES,
  SERVER_PATHS,
} from '~constants/keys';
import { useNavigation } from '@react-navigation/native';
import SCREENS from '~constants/screens';
import useGetNewAcceptedConnections from '~hooks/useGetNewAcceptedConnections';
import { postData } from '~utils/comm/rest';

const initialState = {
  loading: false,
  getNewAcceptedConnections: () => new Promise<void>((_resolve, _reject) => {}),
  setNewAcceptedConnectionsLoading: (_value: boolean) => {},
};

const NotificationsContext = createContext(initialState);

const NotificationsProvider: React.FC<any> = ({ children }) => {
  usePermissions();
  const { clientDidForServer } = useInitializeServerHandshake();
  const {
    loading,
    getNewAcceptedConnections,
    setLoading: setNewAcceptedConnectionsLoading,
  } = useGetNewAcceptedConnections();
  const navigation = useNavigation<any>();

  useEffect(() => {
    if (clientDidForServer) {
      messaging()
        .getToken()
        .then(pushNotificationsToken => {
          const data = {
            did: clientDidForServer,
            pushNotificationsToken,
          };

          postData(SERVER_PATHS.PUSH_NOTIFICATIONS_TOKEN, data).catch(e => {
            console.log(e);
          });
        });

      // Ako se koriste drugi push notification provajderi (ie Amazon SNS, etc)
      // moguce da je potrebno dobaviti APN tokene za iOS na ovaj nacin:
      // if(Platform.OS == 'ios') { messaging().getAPNSToken().then(token => { return saveTokenToDatabase(token); }); }
    }
  }, [clientDidForServer]);

  useEffect(() => {
    const tokenRefreshUnsubscribe = messaging().onTokenRefresh(
      pushNotificationsToken => {
        const data = {
          did: clientDidForServer,
          pushNotificationsToken,
        };

        postData(SERVER_PATHS.PUSH_NOTIFICATIONS_TOKEN, data).catch(e => {
          console.log(e);
        });
      },
    );

    const onMessageUnsubscribe = messaging().onMessage(
      async (remoteMessage: any) => {
        // Hendluje sve notifikacije kada je aplikacija u foreground-u.
        const title = remoteMessage.data?.payload.title;
        const subtitle = remoteMessage.data?.payload.subtitle;
        const pnMessageType = remoteMessage.data?.messageType;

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
      },
    );

    const onForegroundEventUnsubscribe = notifee.onForegroundEvent(
      ({ type, detail }) => {
        // Hendluje kada se klikom na notifikaciju u pozadini otvara aplikacija na iOS-u.
        switch (type) {
          case EventType.PRESS:
            console.log('User pressed notification', detail.notification);
            if (
              detail.notification?.data?.messageType ===
              PUSH_NOTIFICATIONS_MESSAGE_TYPES.NEW_CONNECTION
            ) {
              getNewAcceptedConnections()
                .then(() => {
                  setNewAcceptedConnectionsLoading(false);
                  navigation.navigate(SCREENS.HOME);
                })
                .catch(e => {
                  console.log(e);
                });
            }
            break;
        }
      },
    );

    return () => {
      tokenRefreshUnsubscribe();
      onMessageUnsubscribe();
      onForegroundEventUnsubscribe();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <NotificationsContext.Provider
      value={{
        loading,
        getNewAcceptedConnections,
        setNewAcceptedConnectionsLoading,
      }}>
      {children}
    </NotificationsContext.Provider>
  );
};

export const useNotifications = () => useContext(NotificationsContext);

export default NotificationsProvider;
