import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Welcome from '~containers/welcome/views/Welcome.view';
import PinCode from '~containers/welcome/views/PinCode.view';
import { LogoWithText } from '~assets/icons';
import Header from '~components/Header';
import SCREENS from '~constants/screens';
import { RootStackParamList } from '~types/navigation';
import CustomText from '~components/CustomText';
import { colors } from '~constants/colors';

const SetUpStack = createNativeStackNavigator<RootStackParamList>();

const WelcomeHeader = () => <Header Icon={LogoWithText()} />;
const PinCodeHeader = () => (
  <Header
    Title={
      <CustomText
        text={'Please set up your\nlog in pin code'}
        variant={'h1'}
        color={colors.black}
        weight={'semiBold'}
      />
    }
  />
);

const SetUpStackNavigator = () => {
  return (
    <SetUpStack.Navigator>
      <SetUpStack.Screen
        name={SCREENS.WELCOME}
        component={Welcome}
        options={{
          header: WelcomeHeader,
        }}
      />
      <SetUpStack.Screen
        name={SCREENS.PIN_CODE}
        component={PinCode}
        options={{
          header: PinCodeHeader,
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
