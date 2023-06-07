import React, { useEffect } from 'react';
import { View } from 'react-native';
import SplashScreen from 'react-native-splash-screen';
import { RealmProvider } from './src/providers/RealmProvider';

function App(): JSX.Element {
  useEffect(() => {
    setTimeout(() => {
      SplashScreen.hide();
    }, 2000);
  }, []);

  return (
    <RealmProvider>
      <View />
    </RealmProvider>
  );
}

export default App;
