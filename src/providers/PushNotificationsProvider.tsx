import React, {
  useCallback,
  useEffect,
  useState,
  createContext,
  useContext,
} from 'react';
import { AppState } from 'react-native';
import messaging from '@react-native-firebase/messaging';
import usePermissions from '~hooks/usePermissions';
import {
  ASYNC_STORAGE_KEYS,
  PUSH_NOTIFICATIONS_MESSAGE_TYPES,
  SERVER_PATHS,
} from '~constants/keys';
import { useNavigation } from '@react-navigation/native';
import SCREENS from '~constants/screens';
import { postData } from '~utils/comm/rest';
import { useAsyncStorage } from '~hooks/useAsyncStorage';

const PushNotificationsContext = createContext<any>(null);

const PushNotificationsProvider: React.FC<any> = ({ children }) => {
  usePermissions();
  const { removeData, getData } = useAsyncStorage();
  const navigation = useNavigation<any>();
  const [didForServer, setDidForServer] = useState('');

  const handleUpdatePushToken = useCallback(
    async (pushNotificationsToken: string) => {
      const data = {
        did: didForServer,
        pushNotificationsToken,
      };

      if (didForServer) {
        postData(SERVER_PATHS.PUSH_NOTIFICATIONS_TOKEN, data).catch(e => {
          console.log(e);
        });
      }
    },
    [didForServer],
  );

  useEffect(() => {
    getData(ASYNC_STORAGE_KEYS.DID_FOR_SERVER).then(did => {
      if (did) {
        setDidForServer(did);
      }
    });
  }, [getData]);

  useEffect(() => {
    messaging()
      .getInitialNotification()
      .then(async initialNotification => {
        if (
          initialNotification?.data?.messageType ===
          PUSH_NOTIFICATIONS_MESSAGE_TYPES.NEW_CONNECTION
        ) {
          // TODO: handle new connection push notification (quit mode)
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
    messaging()
      .getToken()
      .then(async pushNotificationsToken => {
        await handleUpdatePushToken(pushNotificationsToken);
      });

    // If you are using other push notification providers (ie Amazon SNS, etc)
    // you might need to get APN tokens for iOS like this:
    // if(Platform.OS == 'ios') { messaging().getAPNSToken().then(token => { return saveTokenToDatabase(token); }); }
  }, [handleUpdatePushToken]);

  useEffect(() => {
    const tokenRefreshUnsubscribe = messaging().onTokenRefresh(
      async pushNotificationsToken => {
        await handleUpdatePushToken(pushNotificationsToken);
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
    <PushNotificationsContext.Provider value={{ setDidForServer }}>
      {children}
    </PushNotificationsContext.Provider>
  );
};

export const usePushNotifications = () => useContext(PushNotificationsContext);

export default PushNotificationsProvider;
