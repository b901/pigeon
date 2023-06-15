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
import ChatsView from '~containers/chats/views/Chats.view';
import GroupsView from '~containers/groups/views/Groups.view';
import ProfileView from '~containers/profile/views/Profile.view';
import CustomTabBar from '~containers/navigation/components/CustomTabBar';
import SCREENS from '~constants/screens';
import { SetUpStackParamList } from '~types/navigation';
import {
  WelcomeHeader,
  PinCodeHeader,
  BiometricsHeader,
  AboutYouHeader,
  TermsAndConditionsHeader,
  HomeHeader,
  ChatsHeader,
  GroupsHeader,
  ProfileHeader,
} from './components/headers';

const MainStack = createNativeStackNavigator<any>();
const HomeStack = createNativeStackNavigator<any>();
const ChatsStack = createNativeStackNavigator<any>();
const GroupsStack = createNativeStackNavigator<any>();
const ProfileStack = createNativeStackNavigator<any>();
const QRCodeStack = createNativeStackNavigator<any>();
const NotificationsStack = createNativeStackNavigator<any>();
const SetUpStack = createNativeStackNavigator<SetUpStackParamList>();
const LogInStack = createNativeStackNavigator<any>();
const MainTab = createBottomTabNavigator<any>();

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
    <MainTab.Navigator tabBar={props => <CustomTabBar {...props} />}>
      <MainTab.Screen
        name={SCREENS.HOME}
        component={HomeView}
        options={{
          header: HomeHeader,
        }}
      />
      <MainTab.Screen
        name={SCREENS.CHATS}
        component={ChatsView}
        options={{
          header: ChatsHeader,
        }}
      />
      <MainTab.Screen
        name={SCREENS.GROUPS}
        component={GroupsView}
        options={{
          header: GroupsHeader,
        }}
      />
      <MainTab.Screen
        name={SCREENS.PROFILE}
        component={ProfileView}
        options={{
          header: ProfileHeader,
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
