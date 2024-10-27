import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ChatView from '~containers/chat/views/Chat.view';
import GroupChatView from '~containers/groupChat/views/GroupChat.view';
import ShareMenu from '~containers/shareMenu/views/ShareMenu.view';
import SCREENS from '~constants/screens';
import OnboardingBackup from '~containers/settings/views/OnboardingBackup.view';
import BackupPhrase from '~containers/settings/views/BackUpPhrase.view';
import ConfirmBackupPhrase from '~containers/settings/views/ConfirmBackUpPhrase.view';
import SearchView from '~containers/search/views/Search.view';
import { GroupChatHeader, OnboardingBackupHeader } from '../components/headers';
import TabNavigator from '../tabs/TabNavigator';

const MainStack = createNativeStackNavigator<any>();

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
      <MainStack.Screen
        name={SCREENS.ONBOARDING_BACKUP}
        component={OnboardingBackup}
        options={{
          header: OnboardingBackupHeader,
        }}
      />
      <MainStack.Screen
        name={SCREENS.BACKUP_PHRASE}
        component={BackupPhrase}
        options={{
          header: OnboardingBackupHeader,
        }}
      />
      <MainStack.Screen
        name={SCREENS.CONFIRM_BACKUP_PHRASE}
        component={ConfirmBackupPhrase}
        options={{
          header: OnboardingBackupHeader,
        }}
      />
    </MainStack.Navigator>
  );
};

export default MainStackNavigator;
