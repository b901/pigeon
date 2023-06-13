import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Welcome from '~containers/welcome/views/Welcome.view';
import PinCodeSetUpView from '~containers/pinCode/views/PinCodeSetUp.view';
import BiometricsView from '~containers/biometrics/views/Biometrics.view';
import AboutYouView from '~containers/aboutYou/views/AboutYou.view';
import TermsAndConditionsView from '~containers/termsAndConditions/views/TermsAndConditions.view';
import { LogoWithText } from '~assets/icons';
import Header from '~components/Header';
import SCREENS from '~constants/screens';
import { SetUpStackParamList } from '~types/navigation';
import CustomText from '~components/CustomText';
import { colors } from '~constants/colors';

const SetUpStack = createNativeStackNavigator<SetUpStackParamList>();

const WelcomeHeader = () => <Header Icon={LogoWithText()} />;
const PinCodeHeader = () => (
  <Header
    Title={
      <CustomText
        text={'Please set up your log in pin code'}
        variant={'h1'}
        color={colors.black}
        weight={'semiBold'}
      />
    }
  />
);

const BiometricsHeader = () => (
  <Header
    Title={
      <CustomText
        text={'Enable biometric log in'}
        variant={'h1'}
        color={colors.black}
        weight={'semiBold'}
      />
    }
  />
);

const AboutYouHeader = () => (
  <Header
    Title={
      <CustomText
        text={'Set up your account'}
        variant={'h1'}
        color={colors.black}
        weight={'semiBold'}
      />
    }
  />
);

const TermsAndConditionsHeader = () => (
  <Header
    Title={
      <CustomText
        text={'Just one more thing.'}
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
        name={SCREENS.PIN_CODE_SET_UP}
        component={PinCodeSetUpView}
        options={{
          header: PinCodeHeader,
        }}
      />
      <SetUpStack.Screen
        name={SCREENS.BIOMETRICS}
        component={BiometricsView}
        options={{
          header: BiometricsHeader,
        }}
      />
      <SetUpStack.Screen
        name={SCREENS.ABOUT_YOU}
        component={AboutYouView}
        options={{
          header: AboutYouHeader,
        }}
      />
      <SetUpStack.Screen
        name={SCREENS.TERMS_AND_CONDITIONS}
        component={TermsAndConditionsView}
        options={{
          header: TermsAndConditionsHeader,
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
