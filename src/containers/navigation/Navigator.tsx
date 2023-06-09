import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Welcome from '~containers/welcome/views/Welcome.view';
import PinCode from '~containers/welcome/views/PinCode.view';
import { LogoWithText } from '~assets/icons';
import Header from '~components/Header';
import SCREENS from '~constants/screens';
import { RootStackParamList } from '~types/navigation';

const SetUpStack = createNativeStackNavigator<RootStackParamList>();

const CustomHeader = () => <Header Icon={LogoWithText()} />;

const SetUpStackNavigator = () => {
  return (
    <SetUpStack.Navigator>
      <SetUpStack.Screen
        name={SCREENS.WELCOME}
        component={Welcome}
        options={{
          header: CustomHeader,
        }}
      />
      <SetUpStack.Screen
        name={SCREENS.PIN_CODE}
        component={PinCode}
        options={{
          header: CustomHeader,
        }}
      />
    </SetUpStack.Navigator>
  );
};

const Navigator = () => {
  return (
    <NavigationContainer>
      <SetUpStackNavigator />
    </NavigationContainer>
  );
};

export default Navigator;
