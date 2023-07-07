import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import CustomSafeAreaView from './src/components/CustomSafeAreaView';
import SplashScreen from 'react-native-splash-screen';
import { RealmProvider } from './src/providers/RealmProvider';
import SessionProvider from './src/providers/SessionProvider';
import AuthProvider from './src/providers/AuthProvider';
import Navigator from './src/containers/navigation/Navigator';
import { colors } from './src/constants/colors';

function App(): JSX.Element {
  useEffect(() => {
    setTimeout(() => {
      SplashScreen.hide();
    }, 1500);
  }, []);

  return (
    <AuthProvider>
      <SessionProvider>
        <RealmProvider>
          <StatusBar backgroundColor={colors.white} barStyle="dark-content" />
          <CustomSafeAreaView>
            <Navigator />
          </CustomSafeAreaView>
        </RealmProvider>
      </SessionProvider>
    </AuthProvider>
  );
}

export default App;
