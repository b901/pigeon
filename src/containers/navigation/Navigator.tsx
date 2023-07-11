import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import TabNavigatorHistoryProvider from '~providers/TabNavigatorHistoryProvider';
import AnimationParamsHomeProvider from '~providers/AnimationParamsHomeProvider';
import AnimationParamsChatsProvider from '~providers/AnimationParamsChatsProvider';
import AnimationParamsGroupsProvider from '~providers/AnimationParamsGroupsProvider';
import useTabStateChangeListener from '~hooks/useTabStateChangeListener';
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
import CustomTopTabBar from '~containers/navigation/components/CustomTopTabBar';
import ChatView from '~containers/chat/views/Chat.view';
import GroupChatView from '~containers/groupChat/views/GroupChat.view';
import ScanQRCodeView from '~containers/qrCode/views/ScanQRCode.view';
import GenerateQRCodeView from '~containers/qrCode/views/GenerateQRCode.view';
import NotificationsView from '~containers/notifications/views/Notifications.view';
import SCREENS from '~constants/screens';
import BackupsView from '~containers/profile/views/Backups.view';
import CreateBackupView from '~containers/profile/views/CreateBackup.view';
import LogInView from '~containers/auth/logIn/views/LogIn.view';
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
  LogInHeader,
  NewChatHeader,
} from './components/headers';
import { SetUpStackParamList } from '~types/navigation';
import ContactsView from '~containers/qrCode/views/Contacts.view';
import { useSession } from '~providers/SessionProvider';
import { useAsyncStorage } from '~hooks/useAsyncStorage';
import { SET_UP_COMPLETED } from '~constants/keys';
import { useAuth } from '~providers/AuthProvider';
import { ActivityIndicator, View } from 'react-native';
import { colors } from '~constants/colors';

const MainStack = createNativeStackNavigator<any>();
const SetUpStack = createNativeStackNavigator<SetUpStackParamList>();
const LogInStack = createNativeStackNavigator<any>();
const QRCodeStack = createNativeStackNavigator<any>();
const ProfileStack = createNativeStackNavigator<any>();
const ContactsTopTab = createMaterialTopTabNavigator<any>();
const Tab = createBottomTabNavigator<any>();

const ContanctsTopTabNavigator = () => {
  return (
    <ContactsTopTab.Navigator tabBar={props => <CustomTopTabBar {...props} />}>
      <ContactsTopTab.Screen name={SCREENS.CONTACTS} component={ContactsView} />
      <ContactsTopTab.Screen
        name={SCREENS.GENERATE_QR_CODE}
        component={GenerateQRCodeView}
        options={{ title: 'Generate code' }}
      />
      <ContactsTopTab.Screen
        name={SCREENS.SCAN_QR_CODE}
        component={ScanQRCodeView}
        options={{ title: 'Scan code' }}
      />
    </ContactsTopTab.Navigator>
  );
};

const LogInStackNavigator = () => {
  return (
    <LogInStack.Navigator>
      <LogInStack.Screen
        name={SCREENS.LOG_IN}
        component={LogInView}
        options={{
          header: LogInHeader,
        }}
      />
    </LogInStack.Navigator>
  );
};

const QRCodeStackNavigator = () => {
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
          header: GenerateQRCodeHeader,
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

const QRCodeStackNavigatorComponent = (props: any) => (
  <QRCodeStackNavigator {...props} />
);

const TabNavigator = () => {
  const { onTabStateChange } = useTabStateChangeListener();

  return (
    <Tab.Navigator tabBar={(props: any) => <CustomTabBar {...props} />}>
      <Tab.Screen
        name={SCREENS.HOME}
        component={HomeView}
        // options={{ header: HomeHeader }}
        listeners={{ state: onTabStateChange }}
      />
      <Tab.Screen
        name={SCREENS.CHATS}
        component={ChatsView}
        // options={{ header: ChatsHeader }}
        listeners={{ state: onTabStateChange }}
      />
      <Tab.Screen
        name={SCREENS.GROUPS}
        component={GroupsView}
        // options={{ header: GroupsHeader }}
        listeners={{ state: onTabStateChange }}
      />
      <Tab.Screen
        name={SCREENS.PROFILE_STACK_NAVIGATOR}
        component={ProfileStackNavigator}
        options={{ headerShown: false }}
        listeners={{ state: onTabStateChange }}
      />
      <Tab.Screen
        name={SCREENS.CONTACTS_TAB_NAVIGATOR}
        component={ContanctsTopTabNavigator}
        options={{ header: NewChatHeader }}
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

const LoadingScreen = () => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.white,
      }}>
      <ActivityIndicator size="large" color={colors.primaryBlue} />
    </View>
  );
};

const Navigator = () => {
  const { isValidSession } = useSession();
  const { realm, setUpDone } = useAuth();

  console.log(setUpDone);

  const renderCorrectNavigator = () => {
    if (!setUpDone && !isValidSession) {
      if (realm) {
        return <SetUpStackNavigator />;
      } else {
        return <LoadingScreen />;
      }
    } else if (setUpDone && !isValidSession) {
      return <LogInStackNavigator />;
    } else if (setUpDone && isValidSession) {
      if (realm) {
        return <MainStackNavigator />;
      } else {
        return <LoadingScreen />;
      }
    }
  };

  return (
    <NavigationContainer>
      <TabNavigatorHistoryProvider>
        <AnimationParamsHomeProvider>
          <AnimationParamsChatsProvider>
            <AnimationParamsGroupsProvider>
              {renderCorrectNavigator()}
            </AnimationParamsGroupsProvider>
          </AnimationParamsChatsProvider>
        </AnimationParamsHomeProvider>
      </TabNavigatorHistoryProvider>
    </NavigationContainer>
  );
};

export default Navigator;
