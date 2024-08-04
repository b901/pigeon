import React, { useEffect } from 'react';
import { StatusBar, NativeModules, NativeEventEmitter } from 'react-native';
import {
  useFonts,
  Inter_300Light,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
} from '@expo-google-fonts/inter';
import CustomSafeAreaView from '~components/CustomSafeAreaView';
import SessionProvider from '~providers/SessionProvider';
import Navigator from '~containers/navigation/Navigator';
import AuthProvider from '~providers/AuthProvider';
import LoadingProvider from '~providers/LoadingProvider';
import ErrorProvider from '~providers/ErrorProvider';
import { colors } from '~constants/colors';
import { DIDCommResolversProxy } from '@sicpa_open_source/didcomm-react-native';
import { TranslationProvider } from './src/providers/LanguageSwitchProvider';
import AudioRecordingPlaybackProvider from './src/providers/AudioRecordingPlaybackProvider';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const { DIDCommResolversProxyModule } = NativeModules;

const App = () => {
  let [fontsLoaded] = useFonts({
    Inter_300Light,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
  });

  useEffect(() => {
    // NOTE: Added DIDComm resolvers initialization here (it's a workaround that will be removed later)
    const nativeEventEmitter = new NativeEventEmitter(
      DIDCommResolversProxyModule,
    );

    DIDCommResolversProxy.start(nativeEventEmitter);

    return () => DIDCommResolversProxy.stop();
  }, []);

  if (!fontsLoaded) {
    // TODO: Would be better to use "expo-splash-screen" to hide once done loading
    // but when I tried adding it iOS doesn't even boot up.
    // Alternatively we can use a loading experience but returning null for now
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ErrorProvider>
        <LoadingProvider>
          <TranslationProvider>
            <AuthProvider>
              <SessionProvider>
                <StatusBar
                  backgroundColor={colors.white}
                  barStyle="dark-content"
                />
                <CustomSafeAreaView>
                  <AudioRecordingPlaybackProvider>
                    <Navigator />
                  </AudioRecordingPlaybackProvider>
                </CustomSafeAreaView>
              </SessionProvider>
            </AuthProvider>
          </TranslationProvider>
        </LoadingProvider>
      </ErrorProvider>
    </GestureHandlerRootView>
  );
};

export default App;
