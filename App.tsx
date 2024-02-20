import React, { useEffect } from 'react';
import { StatusBar, NativeModules, NativeEventEmitter } from 'react-native';
import CustomSafeAreaView from '~components/CustomSafeAreaView';
import SessionProvider from '~providers/SessionProvider';
import Navigator from '~containers/navigation/Navigator';
import AuthProvider from '~providers/AuthProvider';
import WalletProvider from '~providers/WalletProvider';
import LoadingProvider from '~providers/LoadingProvider';
import ErrorProvider from '~providers/ErrorProvider';
import ProfileProvider from './src/providers/ProfileProvider';
import { colors } from '~constants/colors';
import { DIDCommResolversProxy } from '@sicpa_open_source/didcomm-react-native';
import {TranslationProvider} from './src/providers/LanguageSwitchProvider'

const { DIDCommResolversProxyModule } = NativeModules;

const App = (): JSX.Element => {
  useEffect(() => {
    // NOTE: Added DIDComm resolvers initialization here (it's a workaround that will be removed later)
    const nativeEventEmitter = new NativeEventEmitter(
      DIDCommResolversProxyModule,
    );
    DIDCommResolversProxy.start(nativeEventEmitter);
    return () => DIDCommResolversProxy.stop();
  }, []);
  return (
    <ErrorProvider>
      <LoadingProvider>
        <TranslationProvider>
          <AuthProvider>
            <SessionProvider>
              <WalletProvider>
                <ProfileProvider>
                  <StatusBar
                    backgroundColor={colors.white}
                    barStyle="dark-content"
                  />
                  <CustomSafeAreaView>
                    <Navigator />
                  </CustomSafeAreaView>
                </ProfileProvider>
              </WalletProvider>
            </SessionProvider>
          </AuthProvider>
        </TranslationProvider>
      </LoadingProvider>
    </ErrorProvider>
  );
};

export default App;
