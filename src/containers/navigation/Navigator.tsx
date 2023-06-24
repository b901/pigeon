import React, { useState } from 'react';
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
import ChatView from '~containers/chat/views/Chat.view';
import GroupChatView from '~containers/groupChat/views/GroupChat.view';
import ScanQRCodeView from '~containers/qrCode/views/ScanQRCode.view';
import GenerateQRCodeView from '~containers/qrCode/views/GenerateQRCode.view';
import NotificationsView from '~containers/notifications/views/Notifications.view';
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
  ChatHeader,
  GroupChatHeader,
  ScanQRCodeHeader,
  GenerateQRCodeHeader,
  BackupsHeader,
  CreateBackupHeader,
  NotificationsHeader,
} from './components/headers';
import BackupsView from '~containers/profile/views/Backups.view';
import CreateBackupView from '~containers/profile/views/CreateBackup.view';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';

const MainStack = createNativeStackNavigator<any>();
const SetUpStack = createNativeStackNavigator<SetUpStackParamList>();
const LogInStack = createNativeStackNavigator<any>();
const QRCodeStack = createNativeStackNavigator<any>();
const ProfileStack = createNativeStackNavigator<any>();
const Tab = createBottomTabNavigator<any>();

const QRCodeStackNavigator = ({
  lastTabRouteName,
}: {
  lastTabRouteName: string;
}) => {
  // TODO: Instead of passing this prop, we should use custom hook from the TabNavigationHistoryProvider

  return (
    <QRCodeStack.Navigator>
      <QRCodeStack.Screen
        name={SCREENS.SCAN_QR_CODE}
        component={ScanQRCodeView}
        options={{
          header: ScanQRCodeHeader,
        }}
      />
      <QRCodeStack.Screen
        name={SCREENS.GENERATE_QR_CODE}
        component={GenerateQRCodeView}
        options={{
          header: () => (
            <GenerateQRCodeHeader lastTabRouteName={lastTabRouteName} />
          ),
        }}
      />
    </QRCodeStack.Navigator>
  );
};

const ProfileStackNavigator = () => {
  return (
    <ProfileStack.Navigator>
      <ProfileStack.Screen
        name={SCREENS.PROFILE}
        component={ProfileView}
        options={{
          header: ProfileHeader,
        }}
      />
      <ProfileStack.Screen
        name={SCREENS.BACKUPS}
        component={BackupsView}
        options={{
          header: BackupsHeader,
        }}
      />
      <ProfileStack.Screen
        name={SCREENS.CREATE_BACKUP}
        component={CreateBackupView}
        options={{
          header: CreateBackupHeader,
        }}
      />
    </ProfileStack.Navigator>
  );
};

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

const TabBar = (props: any, lastTabRouteName: any) => (
  <CustomTabBar
    {...props}
    lastTabRouteName={lastTabRouteName}
    state={{
      ...props.state,
      routes: props.state.routes.filter(
        (r: any) => r.name !== SCREENS.QR_CODE_STACK_NAVIGATOR,
      ),
    }}
  />
);

const TabNavigator = () => {
  // TODO: Move this to a hook that is part of the TabNavigationHistoryProvider
  const [lastTabRouteName, setLastTabRouteName] = useState('');

  return (
    <Tab.Navigator tabBar={props => TabBar(props, lastTabRouteName)}>
      <Tab.Screen
        name={SCREENS.HOME}
        component={HomeView}
        options={{
          header: HomeHeader,
        }}
        listeners={({ route }) => ({
          state: () => {
            const routeName = route?.name || SCREENS.HOME;
            if (lastTabRouteName !== routeName) {
              setLastTabRouteName(routeName);
            }
          },
        })}
      />
      <Tab.Screen
        name={SCREENS.CHATS}
        component={ChatsView}
        options={{
          header: ChatsHeader,
        }}
        listeners={({ route }) => ({
          state: () => {
            const routeName = route?.name || SCREENS.HOME;
            if (lastTabRouteName !== routeName) {
              setLastTabRouteName(routeName);
            }
          },
        })}
      />
      <Tab.Screen
        name={SCREENS.GROUPS}
        component={GroupsView}
        options={{
          header: GroupsHeader,
        }}
        listeners={({ route }) => ({
          state: () => {
            const routeName = route?.name || SCREENS.HOME;
            if (lastTabRouteName !== routeName) {
              setLastTabRouteName(routeName);
            }
          },
        })}
      />
      <Tab.Screen
        name={SCREENS.PROFILE_STACK_NAVIGATOR}
        component={ProfileStackNavigator}
        options={{
          headerShown: false,
        }}
        listeners={({ route }) => ({
          state: () => {
            const routeName = route?.name || SCREENS.HOME;
            if (lastTabRouteName !== routeName) {
              setLastTabRouteName(routeName);
            }
          },
        })}
      />
      <Tab.Screen
        name={SCREENS.QR_CODE_STACK_NAVIGATOR}
        children={(props: any) => (
          <QRCodeStackNavigator
            {...props}
            lastTabRouteName={lastTabRouteName}
          />
        )}
        options={{
          headerShown: false,
        }}
      />
    </Tab.Navigator>
  );
};

const MainStackNavigator = () => {
  return (
    <MainStack.Navigator>
      <MainStack.Screen
        name={SCREENS.TAB_NAVIGATOR}
        component={TabNavigator}
        options={{
          headerShown: false,
        }}
      />
      <MainStack.Screen
        name={SCREENS.CHAT}
        component={ChatView}
        options={{
          header: ChatHeader,
        }}
      />
      <MainStack.Screen
        name={SCREENS.GROUP_CHAT}
        component={GroupChatView}
        options={{
          header: GroupChatHeader,
        }}
      />
      <MainStack.Screen
        name={SCREENS.NOTIFICATIONS}
        component={NotificationsView}
        options={{
          header: NotificationsHeader,
        }}
      />
    </MainStack.Navigator>
  );
};

const Navigator = () => {
  return (
    <NavigationContainer>
      <MainStackNavigator />
    </NavigationContainer>
  );
};

export default Navigator;
