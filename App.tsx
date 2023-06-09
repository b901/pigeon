import React, { useEffect } from 'react';
import SplashScreen from 'react-native-splash-screen';
import { RealmProvider } from './src/providers/RealmProvider';
import Navigator from './src/containers/navigation/Navigator';

function App(): JSX.Element {
  useEffect(() => {
    setTimeout(() => {
      SplashScreen.hide();
    }, 3000);
  }, []);

  return (
    <RealmProvider>
      <Navigator />
    </RealmProvider>
  );
}

export default App;
