import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { FlashList } from '@shopify/flash-list';
import ProfileListItem from '~components/ProfileListItem';
import Spacer from '~components/Spacer';
import { useAuth } from '~providers/AuthProvider';
import {
  Cloud,
  LogOut,
  LockProfile,
  ProfileIcon,
  ChatIcon,
  NotificationsIcon,
  DatabaseIcon,
  Help,
  InternetIcon,
} from '~assets/icons';
import { colors } from '~constants/colors';
import SCREENS from '~constants/screens';
import normalizeSize from '~utils/normalizeSize';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';

interface IListItem {
  itemName: string;
  icon: React.FC;
  text: string;
  isLast?: boolean;
  routeName?: string;
}

const LIST_ITEMS = [
  {
    itemName: 'profile',
    icon: ProfileIcon,
    text: 'Profile',
    routeName: SCREENS.PROFILE,
  },
  {
    itemName: 'privacy',
    icon: LockProfile,
    text: 'Privacy',
    routeName: SCREENS.PRIVACY,
  },
  {
    itemName: 'conversations',
    icon: ChatIcon,
    text: 'Conversations',
    routeName: '',
  },
  {
    itemName: 'notifications',
    icon: NotificationsIcon,
    text: 'Notifications',
    routeName: '',
  },
  {
    itemName: 'data-and-storage',
    icon: DatabaseIcon,
    text: 'Data and Storage',
    routeName: SCREENS.DATA_AND_STORAGE,
  },
  {
    itemName: 'backups',
    icon: Cloud,
    text: 'Backups',
    routeName: SCREENS.ONBOARDING_BACKUP,
  },
  {
    itemName: 'language',
    icon: InternetIcon,
    text: 'Language',
    routeName: '',
  },
  {
    itemName: 'help',
    icon: Help,
    text: 'Help',
    routeName: '',
  },
  {
    itemName: 'logout',
    icon: LogOut,
    text: 'Logout',
    isLast: true,
    routeName: '',
  },
];

const SettingsView = () => {
  useChangeAndroidNavBarColor();
  const navigation = useNavigation<any>();
  const { logOut } = useAuth();

  const renderItem = ({ item, index }: { item: IListItem; index: number }) => {
    const onPress = () => {
      if (item.itemName === 'logout') {
        return logOut();
      } else if (item.routeName) {
        return navigation.navigate(item.routeName);
      } else {
        return {};
      }
    };
    return (
      <ProfileListItem
        key={index}
        icon={item.icon}
        text={item.text}
        onPress={onPress}
        isLast={item.isLast}
      />
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Spacer distance={'h2'} vertical />
      <View style={styles.listStyle}>
        <FlashList
          estimatedItemSize={normalizeSize(60)}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.contentContainer}
          data={LIST_ITEMS}
          renderItem={renderItem}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  scrollContainer: {},
  avatar: {
    width: normalizeSize(150),
    height: normalizeSize(150),
  },
  listStyle: {
    width: '100%',
    height: '100%',
    marginBottom: normalizeSize(100),
  },
  contentContainer: {
    paddingHorizontal: normalizeSize(20),
  },
});

export default SettingsView;
