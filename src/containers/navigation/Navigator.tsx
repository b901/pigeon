import React, { useCallback, useEffect, useState } from 'react';
import BootSplash from 'react-native-bootsplash';
import { NavigationContainer } from '@react-navigation/native';
import { RealmProvider } from '@realm/react';
import AskarProvider from '~providers/AskarProvider';
import { getRealmConfig } from '~utils/realmHelpers/getRealConfig';
import {
  getMasterKey,
  writeMasterKey,
  getAskarMasterKey,
  writeAskarMasterKey,
} from '~utils/masterKey';
import { useSession } from '~providers/SessionProvider';
import { useAuth } from '~providers/AuthProvider';
import PushNotificationsProvider from '~providers/PushNotificationsProvider';
import ServerHandshakeProvider from '~providers/ServerHandshakeProvider';
import ContactsProvider from '~providers/ContactsProvider';
import SocketProvider from '~providers/SocketProvider';
import ChatsAndGroupsProvider from '~providers/ChatsAndGroupsProvider';
import ShareMenuProvider from '~providers/ShareMenuProvider';
import TabNavigatorHistoryProvider from '~providers/TabNavigatorHistoryProvider';
import LoadingOverlay from '~containers/navigation/components/LoadingOverlay';
import SetUpStackNavigator from './stacks/SetUpStackNavigator';
import LogInStackNavigator from './stacks/LogInStackNavigator';
import MainStackNavigator from './stacks/MainStackNavigator';
import { navigationRef } from './utils/navigationHelpers';
import { useFonts } from 'expo-font';

const Inter_300Light = require('~assets/fonts/Inter_300Light.ttf');
const Inter_400Regular = require('~assets/fonts/Inter_400Regular.ttf');
const Inter_500Medium = require('~assets/fonts/Inter_500Medium.ttf');
const Inter_600SemiBold = require('~assets/fonts/Inter_600SemiBold.ttf');

const Navigator = () => {
  const [loaded, error] = useFonts({
    Inter_300Light,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
  });
  const [navigationReady, setNavigationReady] = useState(false);
  const [askarMasterKey, setAskarMasterKey] = useState('');
  const [masterKey, setMasterKey] = useState<Uint8Array | undefined>();
  const [realmKey, setRealmKey] = useState(0);
  const { isValidSession } = useSession();
  const { setUpCompleted } = useAuth();

  const hideSplash = useCallback(async () => {
    await BootSplash.hide({ fade: true });
  }, []);

  useEffect(() => {
    if ((loaded || error) && navigationReady) {
      hideSplash();
    }
  }, [hideSplash, navigationReady, error, loaded]);

  const fetchMasterKey = useCallback(async () => {
    if (isValidSession) {
      let key = await getMasterKey();
      let askarKey = await getAskarMasterKey();

      if (!key) {
        key = await writeMasterKey();
      }

      if (!askarKey) {
        askarKey = await writeAskarMasterKey();
      }

      setMasterKey(key);
      setAskarMasterKey(askarKey);
    }
  }, [isValidSession]);

  const handleBackupRestored = useCallback(() => {
    setRealmKey(prev => prev + 1);
    fetchMasterKey();
  }, [fetchMasterKey]);

  const handleNavigationReady = useCallback(() => {
    setNavigationReady(true);
  }, []);

  useEffect(() => {
    fetchMasterKey();
  }, [isValidSession, fetchMasterKey]);

  const renderCorrectNavigator = () => {
    if (!setUpCompleted && !isValidSession) {
      return <SetUpStackNavigator onBackupRestored={handleBackupRestored} />;
    } else if (setUpCompleted && !isValidSession) {
      return <LogInStackNavigator />;
    } else if (
      setUpCompleted &&
      isValidSession &&
      masterKey &&
      askarMasterKey
    ) {
      const realmConfig = getRealmConfig(masterKey);

      return (
        <RealmProvider key={realmKey} {...realmConfig}>
          <AskarProvider encryptionKey={askarMasterKey}>
            <PushNotificationsProvider>
              <ServerHandshakeProvider>
                <ContactsProvider>
                  <SocketProvider>
                    <ChatsAndGroupsProvider>
                      <MainStackNavigator />
                    </ChatsAndGroupsProvider>
                  </SocketProvider>
                </ContactsProvider>
              </ServerHandshakeProvider>
            </PushNotificationsProvider>
          </AskarProvider>
        </RealmProvider>
      );
    } else {
      return <LoadingOverlay />;
    }
  };

  return (
    <NavigationContainer onReady={handleNavigationReady} ref={navigationRef}>
      <TabNavigatorHistoryProvider>
        <ShareMenuProvider>{renderCorrectNavigator()}</ShareMenuProvider>
      </TabNavigatorHistoryProvider>
    </NavigationContainer>
  );
};

export default Navigator;
