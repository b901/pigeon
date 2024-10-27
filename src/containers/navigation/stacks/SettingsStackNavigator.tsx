import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  PrivacyHeader,
  ProfileHeader,
  DisplayNameHeader,
  DataAndStorageHeader,
} from '../components/headers';
import SettingsView from '~containers/settings/views/Settings.view';
import ProfileView from '~containers/settings/views/Profile.view';
import PrivacyView from '~containers/settings/views/Privacy.view';
import DataAndStorage from '~containers/settings/views/DataAndStorage.view';
import DisplayName from '~containers/settings/views/DisplayName.view';
import SCREENS from '~constants/screens';

const SettingsStack = createNativeStackNavigator<any>();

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
      <SettingsStack.Screen
        name={SCREENS.DATA_AND_STORAGE}
        component={DataAndStorage}
        options={{
          header: DataAndStorageHeader,
        }}
      />
    </SettingsStack.Navigator>
  );
};

export default SettingsStackNavigator;
