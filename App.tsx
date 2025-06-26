import React from 'react';
import {
  StatusBar,
  StyleSheet,
} from 'react-native';
import CustomSafeAreaView from '~components/CustomSafeAreaView';
import SessionProvider from '~providers/SessionProvider';
import Navigator from '~containers/navigation/Navigator';
import AuthProvider from '~providers/AuthProvider';
import LoadingProvider from '~providers/LoadingProvider';
import ErrorProvider from '~providers/ErrorProvider';
import { colors } from '~constants/colors';
import { TranslationProvider } from './src/providers/LanguageSwitchProvider';
import AudioRecordingPlaybackProvider from './src/providers/AudioRecordingPlaybackProvider';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const App = () => {
  return (
    <GestureHandlerRootView style={styles.container}>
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
