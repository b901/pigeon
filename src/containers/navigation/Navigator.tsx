import React, { useCallback, useEffect, useState } from 'react';
import BootSplash from 'react-native-bootsplash';
import {
  useFonts,
  Inter_300Light,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
} from '@expo-google-fonts/inter';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import TabNavigatorHistoryProvider from '~providers/TabNavigatorHistoryProvider';
import useTabStateChangeListener from '~hooks/useTabStateChangeListener';
import Welcome from '~containers/welcome/views/Welcome.view';
import PinCodeSetUpView from '~containers/pinCode/views/PinCodeSetUp.view';
import BiometricsView from '~containers/biometrics/views/Biometrics.view';
import AboutYouView from '~containers/aboutYou/views/AboutYou.view';
import TermsAndConditionsView from '~containers/termsAndConditions/views/TermsAndConditions.view';
import HomeView from '~containers/home/views/Home.view';
import ChatsView from '~containers/chats/views/Chats.view';
import GroupsView from '~containers/groups/views/Groups.view';
import SettingsView from '~containers/settings/views/Settings.view';
import ProfileView from '~containers/settings/views/Profile.view';
import PrivacyView from '~containers/settings/views/Privacy.view';
import DisplayName from '~containers/settings/views/DisplayName.view';
import CustomTabBar from '~containers/navigation/components/CustomTabBar';
import CustomTopTabBar from '~containers/navigation/components/CustomTopTabBar';
import ChatView from '~containers/chat/views/Chat.view';
import GroupChatView from '~containers/groupChat/views/GroupChat.view';
import ShareMenu from '~containers/shareMenu/views/ShareMenu.view';
import ScanQrCodeView from '~containers/qrCode/views/ScanQrCode.view';
import GenerateQRCodeView from '~containers/qrCode/views/GenerateQRCode.view';
import SCREENS from '~constants/screens';
import OnboardingBackup from '~containers/settings/views/OnboardingBackup.view';
import BackupPhrase from '~containers/settings/views/BackUpPhrase.view';
import ConfirmBackupPhrase from '~containers/settings/views/ConfirmBackUpPhrase.view';
import RestoreBackup from '~containers/settings/views/RestoreBackup.view';
import LogInView from '~containers/auth/logIn/views/LogIn.view';
import SearchView from '~containers/search/views/Search.view';
import {
  WelcomeHeader,
  PinCodeHeader,
  BiometricsHeader,
  AboutYouHeader,
  TermsAndConditionsHeader,
  HomeHeader,
  ChatsHeader,
  GroupsHeader,
  GroupChatHeader,
  OnboardingBackupHeader,
  RestoreBackupHeader,
  PrivacyHeader,
  ProfileHeader,
  DisplayNameHeader,
} from './components/headers';
import { SetUpStackParamList } from '~types/navigation';
import { ProfileStackParamList } from '~types/navigation/profile';
import ContactsView from '~containers/qrCode/views/Contacts.view';
import { useSession } from '~providers/SessionProvider';
import { useAuth } from '~providers/AuthProvider';
import ChatsAndGroupsProvider from '~providers/ChatsAndGroupsProvider';
import ContactsProvider from '~providers/ContactsProvider';
import PushNotificationsProvider from '~providers/PushNotificationsProvider';
import ShareMenuProvider from '~providers/ShareMenuProvider';
import SocketProvider from '~providers/SocketProvider';
import { getMasterKey, writeMasterKey } from '~utils/masterKey';
import {
  Attachment,
  AttachmentData,
  Body,
  Chat,
  Contact,
  DidCommMessage,
  DidData,
  Group,
  Message,
  Profile,
  RepliedToMessage,
  Reaction,
} from '~constants/schemas';
import { RealmProvider } from '@realm/react';
import LoadingOverlay from '~containers/navigation/components/LoadingOverlay';
import { navigationRef } from './utils/navigationHelpers';

const getRealmConfig = (encryptionKey: Uint8Array) => {
  return {
    schema: [
      Attachment,
      AttachmentData,
      Body,
      Chat,
      Contact,
      DidCommMessage,
      DidData,
      Group,
      Message,
      Profile,
      RepliedToMessage,
      Reaction,
    ],
    encryptionKey,
  };
};

const MainStack = createNativeStackNavigator<any>();
const SetUpStack = createNativeStackNavigator<SetUpStackParamList>();
const LogInStack = createNativeStackNavigator<ProfileStackParamList>();
const SettingsStack = createNativeStackNavigator<any>();
const ContactsTopTab = createMaterialTopTabNavigator<any>();
const Tab = createBottomTabNavigator<any>();
const ContactsStack = createNativeStackNavigator();

const TopTabBar = (props: any) => <CustomTopTabBar {...props} />;

const ContactsTopTabNavigator = () => {
  return (
    <ContactsTopTab.Navigator tabBar={TopTabBar}>
      <ContactsTopTab.Screen name={SCREENS.CONTACTS} component={ContactsView} />
      <ContactsTopTab.Screen
        name={SCREENS.GENERATE_QR_CODE}
        component={GenerateQRCodeView}
        options={{ title: 'Share code' }}
      />
      <ContactsTopTab.Screen
        name={SCREENS.SCAN_QR_CODE}
        component={ScanQrCodeView}
        options={{ title: 'Scan code' }}
      />
    </ContactsTopTab.Navigator>
  );
};

const ContactsStackNavigator = () => {
  return (
    <ContactsStack.Navigator>
      <ContactsStack.Screen
        name={SCREENS.CONTACTS_STACK_NAVIGATOR}
        component={ContactsTopTabNavigator}
      />
    </ContactsStack.Navigator>
  );
};

const LogInStackNavigator = () => {
  return (
    <LogInStack.Navigator>
      <LogInStack.Screen
        name={SCREENS.LOG_IN}
        component={LogInView}
        options={{
          headerShown: false,
        }}
      />
    </LogInStack.Navigator>
  );
};

const SettingsStackNavigator = () => {
  return (
    <SettingsStack.Navigator>
      <SettingsStack.Screen
        name={SCREENS.SETTINGS_TAB_NAVIGATOR}
        component={SettingsView}
        options={{
          headerShown: false,
        }}
      />
      <SettingsStack.Screen
        name={SCREENS.PROFILE}
        component={ProfileView}
        options={{
          header: ProfileHeader,
        }}
      />
      <SettingsStack.Screen
        name={SCREENS.UPDATE_DISPLAY_NAME}
        component={DisplayName}
        options={{
          header: DisplayNameHeader,
        }}
      />
      <SettingsStack.Screen
        name={SCREENS.PRIVACY}
        component={PrivacyView}
        options={{
          header: PrivacyHeader,
        }}
      />
    </SettingsStack.Navigator>
  );
};

const SetUpStackNavigator = ({
  onBackupRestored,
}: {
  onBackupRestored: () => void;
}) => {
  // TODO: Prevent back button on Android as well.
  return (
    <SetUpStack.Navigator screenOptions={{ gestureEnabled: false }}>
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
      <SetUpStack.Screen
        name={SCREENS.RESTORE_BACKUP}
        options={{
          header: RestoreBackupHeader,
        }}>
        {({ navigation, route }) => (
          <RestoreBackup
            navigation={navigation}
            route={route}
            onBackupRestored={onBackupRestored}
          />
        )}
      </SetUpStack.Screen>
    </SetUpStack.Navigator>
  );
};

const TabBar = (props: any) => <CustomTabBar {...props} />;

const TabNavigator = () => {
  const { onTabStateChange } = useTabStateChangeListener();

  return (
    <Tab.Navigator tabBar={TabBar}>
      <Tab.Screen
        name={SCREENS.HOME}
        component={HomeView}
        options={{ header: HomeHeader }}
        listeners={{ state: onTabStateChange }}
      />
      <Tab.Screen
        name={SCREENS.CHATS}
        component={ChatsView}
        options={{ header: ChatsHeader }}
        listeners={{ state: onTabStateChange }}
      />
      <Tab.Screen
        name={SCREENS.GROUPS}
        component={GroupsView}
        options={{ header: GroupsHeader }}
        listeners={{ state: onTabStateChange }}
      />
      <Tab.Screen
        name={SCREENS.SETTINGS}
        component={SettingsStackNavigator}
        options={{ headerShown: false }}
        listeners={{ state: onTabStateChange }}
      />
      <Tab.Screen
        name={SCREENS.CONTACTS_TAB_NAVIGATOR}
        component={ContactsStackNavigator}
        options={{ headerShown: false }} // Header is managed by the stack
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
        initialParams={{ fromShareMenu: false }}
      />
      <MainStack.Screen
        name={SCREENS.GROUP_CHAT}
        component={GroupChatView}
        options={{
          header: GroupChatHeader,
        }}
      />
      <MainStack.Screen name={SCREENS.SEARCH} component={SearchView} />
      <MainStack.Screen name={SCREENS.SHARE} component={ShareMenu} />
      <SettingsStack.Screen
        name={SCREENS.ONBOARDING_BACKUP}
        component={OnboardingBackup}
        options={{
          header: OnboardingBackupHeader,
        }}
      />
      <SettingsStack.Screen
        name={SCREENS.BACKUP_PHRASE}
        component={BackupPhrase}
        options={{
          header: OnboardingBackupHeader,
        }}
      />
      <SettingsStack.Screen
        name={SCREENS.CONFIRM_BACKUP_PHRASE}
        component={ConfirmBackupPhrase}
        options={{
          header: OnboardingBackupHeader,
        }}
      />
    </MainStack.Navigator>
  );
};

const Navigator = () => {
  const [masterKey, setMasterKey] = useState<Uint8Array | undefined>();
  const [realmKey, setRealmKey] = useState(0);
  const { isValidSession } = useSession();
  const { setUpCompleted } = useAuth();
  useFonts({
    Inter_300Light,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
  });

  const hideBootsplash = useCallback(async () => {
    // TODO: There is an ongoing issue with fontsLoaded from useFonts hook: https://github.com/expo/expo/issues/21885
    //       We should check if the font has loaded and then to hide the splash screen, but for now we will hide it
    //       nonetheless because fontsLoaded is almost always false.
    await BootSplash.hide({ fade: true });
  }, []);

  const fetchMasterKey = useCallback(async () => {
    if (isValidSession) {
      let key = await getMasterKey();
      if (!key) {
        key = await writeMasterKey();
      }
      setMasterKey(key);
    }
  }, [isValidSession]);

  const handleBackupRestored = useCallback(() => {
    setRealmKey(prev => prev + 1);
    fetchMasterKey();
  }, [fetchMasterKey]);

  useEffect(() => {
    fetchMasterKey();
  }, [isValidSession, fetchMasterKey]);

  const renderCorrectNavigator = () => {
    if (!setUpCompleted && !isValidSession) {
      return <SetUpStackNavigator onBackupRestored={handleBackupRestored} />;
    } else if (setUpCompleted && !isValidSession) {
      return <LogInStackNavigator />;
    } else if (setUpCompleted && isValidSession && masterKey) {
      const realmConfig = getRealmConfig(masterKey);

      return (
        <RealmProvider key={realmKey} {...realmConfig}>
          <PushNotificationsProvider>
            <ContactsProvider>
              <SocketProvider>
                <ChatsAndGroupsProvider>
                  <MainStackNavigator />
                </ChatsAndGroupsProvider>
              </SocketProvider>
            </ContactsProvider>
          </PushNotificationsProvider>
        </RealmProvider>
      );
    } else {
      return <LoadingOverlay />;
    }
  };

  return (
    <NavigationContainer onReady={hideBootsplash} ref={navigationRef}>
      <TabNavigatorHistoryProvider>
        <ShareMenuProvider>{renderCorrectNavigator()}</ShareMenuProvider>
      </TabNavigatorHistoryProvider>
    </NavigationContainer>
  );
};

export default Navigator;
