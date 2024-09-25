import React, { useCallback, useEffect, useState } from 'react';
import BootSplash from 'react-native-bootsplash';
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
import ProfileView from '~containers/profile/views/Profile.view';
import CustomTabBar from '~containers/navigation/components/CustomTabBar';
import CustomTopTabBar from '~containers/navigation/components/CustomTopTabBar';
import ChatView from '~containers/chat/views/Chat.view';
import GroupChatView from '~containers/groupChat/views/GroupChat.view';
import ScanQrCodeView from '~containers/qrCode/views/ScanQrCode.view';
import GenerateQRCodeView from '~containers/qrCode/views/GenerateQRCode.view';
import SCREENS from '~constants/screens';
import BackupsView from '~containers/profile/views/Backups.view';
import CreateBackupView from '~containers/profile/views/CreateBackup.view';
import OnboardingBackup from '~containers/profile/views/OnboardingBackup.view';
import BackupPhrase from '~containers/profile/views/BackUpPhrase.view';
import ConfirmBackupPhrase from '~containers/profile/views/ConfirmBackUpPhrase.view';
import RestoreBackup from '~containers/profile/views/RestoreBackup.view';
import LogInView from '~containers/auth/logIn/views/LogIn.view';
import SearchView from '~containers/search/views/Search.view';
import ContactsSearchView from '~containers/search/views/ContactsSearch.view';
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
  BackupsHeader,
  CreateBackupHeader,
  NewChatHeader,
  SearchHeader,
  OnboardingBackupHeader,
  RestoreBackupHeader,
} from './components/headers';
import { SetUpStackParamList } from '~types/navigation';
import { ProfileStackParamList } from '~types/navigation/profile';
import ContactsView from '~containers/qrCode/views/Contacts.view';
import { useSession } from '~providers/SessionProvider';
import { useAuth } from '~providers/AuthProvider';
import ChatsAndGroupsProvider from '~providers/ChatsAndGroupsProvider';
import ContactsProvider from '~providers/ContactsProvider';
import PushNotificationsProvider from '~providers/PushNotificationsProvider';
import SocketProvider from '~providers/SocketProvider';
import { generateRandomBytes } from '~utils/cryptographyHelpers';
import { ASYNC_STORAGE_KEYS, KEYSTORE_SERVICE_NAMES } from '~constants/keys';
import { secureGetData, secureSetData } from '~utils/asyncStorage';
import Keychain from 'react-native-keychain';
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
import {
  useFonts,
  Inter_300Light,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
} from '@expo-google-fonts/inter';

const keystoreOptions = {
  // TODO: This triggers a prompt for keychain biometrics to get the master key on iOS. This is different biometrics from the
  //  one we use for authentication. It's a good idea to use this option, but it's commented out for now, as we need to
  //  update the mechanism that deals with getting the master key. If we skip this step during login, the app will crash,
  //  as it will generate and store the new master key that overwrites the old one and the user will lose access to their data.
  // accessControl: Keychain.ACCESS_CONTROL.USER_PRESENCE,
  accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
  securityLevel: Keychain.SECURITY_LEVEL.SECURE_HARDWARE,
};

export const writeMasterKey = async (masterKey?: Uint8Array) => {
  try {
    const options = {
      ...keystoreOptions,
      service: KEYSTORE_SERVICE_NAMES.MASTER_KEY_SERVICE,
    };

    let mKey: Uint8Array;

    if (masterKey) {
      mKey = masterKey;
    } else {
      mKey = generateRandomBytes(64);
    }

    await secureSetData(ASYNC_STORAGE_KEYS.MASTER_KEY, mKey, options);

    return mKey;
  } catch (e) {
    console.log(e);
  }
};

export const getMasterKey = async () => {
  try {
    return (await secureGetData(
      ASYNC_STORAGE_KEYS.MASTER_KEY,
      KEYSTORE_SERVICE_NAMES.MASTER_KEY_SERVICE,
    )) as Uint8Array;
  } catch (e) {
    console.log(e);
  }
};

const getRealmConfig = (encryptionKey?: Uint8Array, path?: string) => {
  return {
    schema: [
      Message,
      Chat,
      Group,
      Contact,
      Profile,
      Attachment,
      Body,
      DidCommMessage,
      AttachmentData,
      DidData,
      RepliedToMessage,
      Reaction,
    ],
    encryptionKey,
    path,
  };
};

const MainStack = createNativeStackNavigator<any>();
const SetUpStack = createNativeStackNavigator<SetUpStackParamList>();
const LogInStack = createNativeStackNavigator<ProfileStackParamList>();
const ProfileStack = createNativeStackNavigator<any>();
const ContactsTopTab = createMaterialTopTabNavigator<any>();
const Tab = createBottomTabNavigator<any>();

const TopTabBar = (props: any) => <CustomTopTabBar {...props} />;

const ContactsTopTabNavigator = () => {
  return (
    <ContactsTopTab.Navigator
      tabBar={TopTabBar}
      screenOptions={{
        lazy: true,
      }}>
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

const ProfileStackNavigator = () => {
  return (
    <ProfileStack.Navigator>
      <ProfileStack.Screen
        name={SCREENS.PROFILE}
        component={ProfileView}
        options={{
          headerShown: false,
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
      <ProfileStack.Screen
        name={SCREENS.ONBOARDING_BACKUP}
        component={OnboardingBackup}
        options={{
          header: OnboardingBackupHeader,
        }}
      />
      <ProfileStack.Screen
        name={SCREENS.BACKUP_PHRASE}
        component={BackupPhrase}
        options={{
          header: OnboardingBackupHeader,
        }}
      />
      <ProfileStack.Screen
        name={SCREENS.CONFIRM_BACKUP_PHRASE}
        component={ConfirmBackupPhrase}
        options={{
          header: OnboardingBackupHeader,
        }}
      />
    </ProfileStack.Navigator>
  );
};

const SetUpStackNavigator = ({
  setRealmPath,
  onBackupRestored,
}: {
  setRealmPath: (path: string) => void;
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
            setRealmPath={setRealmPath}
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
        name={SCREENS.PROFILE_STACK_NAVIGATOR}
        component={ProfileStackNavigator}
        options={{ headerShown: false }}
        listeners={{ state: onTabStateChange }}
      />
      <Tab.Screen
        name={SCREENS.CONTACTS_TAB_NAVIGATOR}
        component={ContactsTopTabNavigator}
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
      <MainStack.Screen name={SCREENS.CHAT} component={ChatView} />
      <MainStack.Screen
        name={SCREENS.GROUP_CHAT}
        component={GroupChatView}
        options={{
          header: GroupChatHeader,
        }}
      />
      <MainStack.Screen
        name={SCREENS.SEARCH}
        component={SearchView}
        options={{
          header: SearchHeader,
        }}
      />
      <MainStack.Screen
        name={SCREENS.CONTACTS_SEARCH}
        component={ContactsSearchView}
        options={{
          header: SearchHeader,
        }}
      />
    </MainStack.Navigator>
  );
};

const Navigator = () => {
  const [masterKey, setMasterKey] = useState<Uint8Array | undefined>();
  const [realmKey, setRealmKey] = useState(0);
  const [realmPath, setRealmPath] = useState<string | undefined>();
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
      return (
        <SetUpStackNavigator
          setRealmPath={setRealmPath}
          onBackupRestored={handleBackupRestored}
        />
      );
    } else if (setUpCompleted && !isValidSession) {
      return <LogInStackNavigator />;
    } else if (setUpCompleted && isValidSession && masterKey) {
      const realmConfig = getRealmConfig(masterKey, realmPath);
      console.log('realmConfig', realmConfig);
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
    <NavigationContainer onReady={hideBootsplash}>
      <TabNavigatorHistoryProvider>
        {renderCorrectNavigator()}
      </TabNavigatorHistoryProvider>
    </NavigationContainer>
  );
};

export default Navigator;
