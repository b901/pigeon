import React from 'react';
import { View } from 'react-native';
import { RealmProvider } from './src/providers/RealmProvider';

function App(): JSX.Element {
  return (
    <RealmProvider>
      <View />
    </RealmProvider>
  );
}

export default App;
