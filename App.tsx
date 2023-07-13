import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import CustomSafeAreaView from '~components/CustomSafeAreaView';
import SplashScreen from 'react-native-splash-screen';
import SessionProvider from '~providers/SessionProvider';
import Navigator from '~containers/navigation/Navigator';
import AuthProvider from '~providers/AuthProvider';
import WalletProvider from '~providers/WalletProvider';
import LoadingProvider from '~providers/LoadingProvider';
import ErrorProvider from '~providers/ErrorProvider';
import ProfileProvider from './src/providers/ProfileProvider';
import { colors } from '~constants/colors';

const App = (): JSX.Element => {
  useEffect(() => {
    setTimeout(() => {
      SplashScreen.hide();
    }, 1500);
  }, []);

  return (
    <ErrorProvider>
      <LoadingProvider>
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
      </LoadingProvider>
    </ErrorProvider>
  );
};

export default App;
