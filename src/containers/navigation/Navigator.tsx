import React, { useCallback, useEffect, useState } from 'react';
import BootSplash from 'react-native-bootsplash';
import {
  useFonts,
  Inter_300Light,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
} from '@expo-google-fonts/inter';
import { NavigationContainer } from '@react-navigation/native';
import TabNavigatorHistoryProvider from '~providers/TabNavigatorHistoryProvider';
import { useSession } from '~providers/SessionProvider';
import { useAuth } from '~providers/AuthProvider';
import ChatsAndGroupsProvider from '~providers/ChatsAndGroupsProvider';
import ContactsProvider from '~providers/ContactsProvider';
import PushNotificationsProvider from '~providers/PushNotificationsProvider';
import ShareMenuProvider from '~providers/ShareMenuProvider';
import SocketProvider from '~providers/SocketProvider';
import { getMasterKey, writeMasterKey } from '~utils/masterKey';
import { getRealmConfig } from '~utils/realmHelpers/getRealConfig';
import { RealmProvider } from '@realm/react';
import LoadingOverlay from '~containers/navigation/components/LoadingOverlay';
import { navigationRef } from './utils/navigationHelpers';
import SetUpStackNavigator from './stacks/SetUpStackNavigator';
import LogInStackNavigator from './stacks/LogInStackNavigator';
import MainStackNavigator from './stacks/MainStackNavigator';
import ServerHandshakeProvider from '~providers/ServerHandshakeProvider';

const Navigator = () => {
  const [masterKey, setMasterKey] = useState<Uint8Array | undefined>();
  const [realmKey, setRealmKey] = useState(0);
  const { isValidSession } = useSession();
  const { setUpCompleted } = useAuth();
  useFonts({
    Inter_300Light,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
  });

  const hideBootsplash = useCallback(async () => {
    // TODO: There is an ongoing issue with fontsLoaded from useFonts hook: https://github.com/expo/expo/issues/21885
    //       We should check if the font has loaded and then to hide the splash screen, but for now we will hide it
    //       nonetheless because fontsLoaded is almost always false.
    await BootSplash.hide({ fade: true });
  }, []);

  const fetchMasterKey = useCallback(async () => {
    if (isValidSession) {
      let key = await getMasterKey();
      if (!key) {
        key = await writeMasterKey();
      }
      setMasterKey(key);
    }
  }, [isValidSession]);

  const handleBackupRestored = useCallback(() => {
    setRealmKey(prev => prev + 1);
    fetchMasterKey();
  }, [fetchMasterKey]);

  useEffect(() => {
    fetchMasterKey();
  }, [isValidSession, fetchMasterKey]);

  const renderCorrectNavigator = () => {
    if (!setUpCompleted && !isValidSession) {
      return <SetUpStackNavigator onBackupRestored={handleBackupRestored} />;
    } else if (setUpCompleted && !isValidSession) {
      return <LogInStackNavigator />;
    } else if (setUpCompleted && isValidSession && masterKey) {
      const realmConfig = getRealmConfig(masterKey);

      return (
        <RealmProvider key={realmKey} {...realmConfig}>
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
        </RealmProvider>
      );
    } else {
      return <LoadingOverlay />;
    }
  };

  return (
    <NavigationContainer onReady={hideBootsplash} ref={navigationRef}>
      <TabNavigatorHistoryProvider>
        <ShareMenuProvider>{renderCorrectNavigator()}</ShareMenuProvider>
      </TabNavigatorHistoryProvider>
    </NavigationContainer>
  );
};

export default Navigator;
