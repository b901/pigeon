import React from 'react';
import { StatusBar } from 'react-native';
import CustomSafeAreaView from '~components/CustomSafeAreaView';
import SessionProvider from '~providers/SessionProvider';
import Navigator from '~containers/navigation/Navigator';
import AuthProvider from '~providers/AuthProvider';
import WalletProvider from '~providers/WalletProvider';
import LoadingProvider from '~providers/LoadingProvider';
import ErrorProvider from '~providers/ErrorProvider';
import ProfileProvider from './src/providers/ProfileProvider';
import { colors } from '~constants/colors';

const App = (): JSX.Element => {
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
