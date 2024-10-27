import React from 'react';
import { HomeHeader, ChatsHeader, GroupsHeader } from '../components/headers';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import useTabStateChangeListener from '~hooks/useTabStateChangeListener';
import HomeView from '~containers/home/views/Home.view';
import ChatsView from '~containers/chats/views/Chats.view';
import GroupsView from '~containers/groups/views/Groups.view';
import CustomTabBar from '~containers/navigation/components/CustomTabBar';
import SCREENS from '~constants/screens';
import SettingsStackNavigator from '../stacks/SettingsStackNavigator';
import ContactsStackNavigator from '../stacks/ContactsStackNavigator';

const Tab = createBottomTabNavigator<any>();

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
        name={SCREENS.SETTINGS_TAB_NAVIGATOR}
        component={SettingsStackNavigator}
        options={{ headerShown: false }}
        listeners={{ state: onTabStateChange }}
      />
      <Tab.Screen
        name={SCREENS.CONTACTS_TAB_NAVIGATOR}
        component={ContactsStackNavigator}
        options={{ headerShown: false }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;
