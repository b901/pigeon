import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import CustomSafeAreaView from '~components/CustomSafeAreaView';
import SplashScreen from 'react-native-splash-screen';
import SessionProvider from '~providers/SessionProvider';
import Navigator from '~containers/navigation/Navigator';
import AuthProvider from './src/providers/AuthProvider';
import { colors } from '~constants/colors';

const App = (): JSX.Element => {
  useEffect(() => {
    setTimeout(() => {
      SplashScreen.hide();
    }, 1500);
  }, []);

  return (
    <AuthProvider>
      <SessionProvider>
        <StatusBar backgroundColor={colors.white} barStyle="dark-content" />
        <CustomSafeAreaView>
          <Navigator />
        </CustomSafeAreaView>
      </SessionProvider>
    </AuthProvider>
  );
};

export default App;
