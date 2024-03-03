import React, { createContext, useContext, useEffect } from 'react';
import { AppState } from 'react-native';
import messaging from '@react-native-firebase/messaging';
import usePermissions from '~hooks/usePermissions';
import useInitializeServerHandshake from '~hooks/useInitializeServerHandshake';
import {
  ASYNC_STORAGE_KEYS,
  PUSH_NOTIFICATIONS_MESSAGE_TYPES,
  SERVER_PATHS,
} from '~constants/keys';
import { useNavigation } from '@react-navigation/native';
import SCREENS from '~constants/screens';
import useGetNewAcceptedConnections from '~hooks/useGetNewAcceptedConnections';
import { postData } from '~utils/comm/rest';
import { useAsyncStorage } from '~hooks/useAsyncStorage';

const initialState = {
  loading: false,
  getNewAcceptedConnections: () => new Promise<void>((_resolve, _reject) => {}),
};

const PushNotificationsContext = createContext(initialState);

const PushNotificationsProvider: React.FC<any> = ({ children }) => {
  usePermissions();
  const { removeData, getData } = useAsyncStorage();
  const { clientDidForServer } = useInitializeServerHandshake();
  const { loading, getNewAcceptedConnections } = useGetNewAcceptedConnections();
  const navigation = useNavigation<any>();

  useEffect(() => {
    messaging()
      .getInitialNotification()
      .then(async initialNotification => {
        if (
          initialNotification?.data?.messageType ===
          PUSH_NOTIFICATIONS_MESSAGE_TYPES.NEW_CONNECTION
        ) {
          await getNewAcceptedConnections();
        }
      });

    const handleAppStateChange = (nextAppState: string) => {
      if (nextAppState === 'active') {
        getData(ASYNC_STORAGE_KEYS.PENDING_NAVIGATION_PARAMS).then(
          async (pendingNavigationParams: any) => {
            if (pendingNavigationParams) {
              const { screen, params } = pendingNavigationParams;
              await removeData(ASYNC_STORAGE_KEYS.PENDING_NAVIGATION_PARAMS);
              navigation.navigate(screen, params);
            }
          },
        );
      }
    };

    const subscription = AppState.addEventListener(
      'change',
      handleAppStateChange,
    );

    return () => subscription.remove();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
        const title = remoteMessage.notification.title;
        const body = remoteMessage.notification.body;
        const messageType = remoteMessage.data.messageType;
      },
    );

    return () => {
      tokenRefreshUnsubscribe();
      onMessageUnsubscribe();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <PushNotificationsContext.Provider
      value={{
        loading,
        getNewAcceptedConnections,
      }}>
      {children}
    </PushNotificationsContext.Provider>
  );
};

export const usePushNotifications = () => useContext(PushNotificationsContext);

export default PushNotificationsProvider;
