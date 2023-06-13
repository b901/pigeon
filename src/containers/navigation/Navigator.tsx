import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Welcome from '~containers/welcome/views/Welcome.view';
import PinCodeSetUpView from '~containers/pinCode/views/PinCodeSetUp.view';
import BiometricsView from '~containers/biometrics/views/Biometrics.view';
import AboutYouView from '~containers/aboutYou/views/AboutYou.view';
import TermsAndConditionsView from '~containers/termsAndConditions/views/TermsAndConditions.view';
import HomeView from '~containers/home/views/Home.view';
import Header from '~components/Header';
import CustomText from '~components/CustomText';
import {
  LogoWithText,
  HomeBlurred,
  HomeFocused,
  ChatBlurred,
  ChatFocused,
  GroupsBlurred,
  GroupsFocused,
  ProfileBlurred,
  ProfileFocused,
} from '~assets/icons';
import { colors } from '~constants/colors';
import SCREENS from '~constants/screens';
import { SetUpStackParamList } from '~types/navigation';

const SetUpStack = createNativeStackNavigator<SetUpStackParamList>();
const MainTab = createBottomTabNavigator<any>();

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

const HomeHeader = () => (
  <Header
    Title={
      <CustomText
        text={'Home'}
        variant={'h1'}
        color={colors.black}
        weight={'regular'}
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

const MainTabNavigator = () => {
  return (
    <MainTab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => {
          if (route.name === SCREENS.HOME) {
            if (focused) {
              return <HomeFocused />;
            } else {
              return <HomeBlurred />;
            }
          } else if (route.name === SCREENS.CHATS) {
            if (focused) {
              return <ChatFocused />;
            } else {
              return <ChatBlurred />;
            }
          } else if (route.name === SCREENS.GROUPS) {
            if (focused) {
              return <GroupsFocused />;
            } else {
              return <GroupsBlurred />;
            }
          } else {
            if (focused) {
              return <ProfileFocused />;
            } else {
              return <ProfileBlurred />;
            }
          }
        },
        tabBarActiveTintColor: 'tomato',
        tabBarInactiveTintColor: 'gray',
      })}>
      <MainTab.Screen
        name={SCREENS.HOME}
        component={HomeView}
        options={{
          header: HomeHeader,
        }}
      />
    </MainTab.Navigator>
  );
};

const Navigator = () => {
  return (
    <NavigationContainer>
      <MainTabNavigator />
    </NavigationContainer>
  );
};

export default Navigator;
