import React, {
  useCallback,
  useEffect,
  useState,
  createContext,
  useContext,
  useRef,
} from 'react';
import { AppState } from 'react-native';
import notifee, { EventType, AndroidImportance } from '@notifee/react-native';
import messaging from '@react-native-firebase/messaging';
import usePermissions from '~hooks/usePermissions';
import {
  ASYNC_STORAGE_KEYS,
  PUSH_NOTIFICATIONS_MESSAGE_TYPES,
  SERVER_PATHS,
} from '~constants/keys';
import { useNavigation } from '@react-navigation/native';
import { postData } from '~utils/comm/rest';
import { getData, removeData } from '~utils/asyncStorage';
import SCREENS from '~constants/screens';

const PushNotificationsContext = createContext<any>(null);

const PushNotificationsProvider: React.FC<any> = ({ children }) => {
  usePermissions();
  const arrivedMessageRendered = useRef(false);
  const navigation = useNavigation<any>();
  const [didForServer, setDidForServer] = useState('');
  const [pushNotificationsToken, setPushNotificationsToken] = useState('');

  const handleForegroundNotification = () => {
    navigation.navigate(SCREENS.HOME, {
      triggerGetNewAcceptedConnections: true,
    });
  };

  const handleUpdatePushToken = useCallback(
    async (pushToken: string) => {
      const data = {
        did: didForServer,
        pushNotificationsToken: pushToken,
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
  }, []);

  useEffect(() => {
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

    const appStateEventSubscription = AppState.addEventListener(
      'change',
      handleAppStateChange,
    );

    return () => {
      appStateEventSubscription.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    messaging()
      .getToken()
      .then(async token => {
        setPushNotificationsToken(token);
        await handleUpdatePushToken(token);
      });

    const tokenRefreshUnsubscribe = messaging().onTokenRefresh(async token => {
      setPushNotificationsToken(token);
      await handleUpdatePushToken(token);
    });

    const onMessageUnsubscribe = messaging().onMessage(
      async (remoteMessage: any) => {
        const title = remoteMessage.notification.title;
        const body = remoteMessage.notification.body;
        const messageType = remoteMessage.data.messageType;

        if (
          messageType === PUSH_NOTIFICATIONS_MESSAGE_TYPES.NEW_MESSAGE &&
          arrivedMessageRendered.current
        ) {
          arrivedMessageRendered.current = false;
          return;
        }

        const channelId = await notifee.createChannel({
          id: 'default',
          name: 'Default Channel',
          importance: AndroidImportance.HIGH,
        });

        await notifee.displayNotification({
          title,
          body,
          data: {
            messageType,
          },
          android: {
            channelId,
            pressAction: {
              id: 'default',
            },
          },
        });
      },
    );

    const notifeeForegroundEventSubscription = notifee.onForegroundEvent(
      ({ type, detail }) => {
        switch (type) {
          case EventType.PRESS:
            if (
              detail.notification?.data?.messageType ===
              PUSH_NOTIFICATIONS_MESSAGE_TYPES.NEW_CONNECTION
            ) {
              handleForegroundNotification();
            }
            break;
        }
      },
    );

    return () => {
      tokenRefreshUnsubscribe();
      onMessageUnsubscribe();
      notifeeForegroundEventSubscription();
    };

    // If you are using other push notification providers (ie Amazon SNS, etc.)
    // you might need to get APN tokens for iOS like this:
    // if(Platform.OS == 'ios') { messaging().getAPNSToken().then(token => { return saveTokenToDatabase(token); }); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [handleUpdatePushToken]);

  return (
    <PushNotificationsContext.Provider
      value={{
        setDidForServer,
        pushNotificationsToken,
        arrivedMessageRendered,
      }}>
      {children}
    </PushNotificationsContext.Provider>
  );
};

export const usePushNotifications = () => useContext(PushNotificationsContext);

export default PushNotificationsProvider;
