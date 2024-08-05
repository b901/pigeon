import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import CustomText from '~components/CustomText';
import ProfileListItem from '~components/ProfileListItem';
import Spacer from '~components/Spacer';
import {
  Cloud,
  QRCode,
  LogOut,
  Bell,
  Help,
  ChatBlurred,
  Trash,
  Gift,
  InviteFriend,
} from '~assets/icons';
import LockProfile from '~assets/svg/lock.svg';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { FlashList } from '@shopify/flash-list';
import ProfileImageSetter from '~components/ProfileImageSetter';
import { useTranslation } from '~providers/LanguageSwitchProvider';
import SCREENS from '~constants/screens';

interface IListItem {
  itemName: string;
  icon: React.FC;
  text: string;
  isLast?: boolean;
  routeName?: string;
}

const LIST_ITEMS = [
  {
    itemName: 'backups',
    icon: Cloud,
    text: 'Backups',
    routeName: SCREENS.ONBOARDING_BACKUP,
  },
  {
    itemName: 'generateqrcode',
    icon: QRCode,
    text: 'Generate QR Code',
    routeName: SCREENS.GENERATE_QR_CODE,
  },
  {
    itemName: 'privacy',
    icon: LockProfile,
    text: 'Privacy',
    routeName: '',
  },
  {
    itemName: 'notifications',
    icon: Bell,
    text: 'Notifications',
    routeName: '',
  },
  {
    itemName: 'conversations',
    icon: ChatBlurred,
    text: 'Conversations',
    routeName: '',
  },
  {
    itemName: 'inviteafriend',
    icon: InviteFriend,
    text: 'Invite a friend',
    routeName: '',
  },
  {
    itemName: 'help',
    icon: Help,
    text: 'Help',
    routeName: '',
  },
  {
    itemName: 'deletedata',
    icon: Trash,
    text: 'Delete data',
    routeName: '',
  },
  {
    itemName: 'gift',
    icon: Gift,
    text: 'Donate',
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

const ProfileView = () => {
  const navigation = useNavigation<any>();
  const { t } = useTranslation();

  const renderItem = ({ item, index }: { item: IListItem; index: number }) => {
    const onPress = () =>
      item.routeName ? navigation.navigate(item.routeName) : {};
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
      <View style={styles.avatarContainer}>
        <ProfileImageSetter
          handleSetAvatarImage={() => {}}
          avatar={
            'https://buffer.com/cdn-cgi/image/w=1000,fit=contain,q=90,f=auto/library/content/images/size/w600/2023/10/free-images.jpg'
          }
        />
      </View>

      <Spacer distance={'h5'} vertical />
      <View style={styles.textCenter}>
        <CustomText
          text={t('profile.displayName')}
          variant={'h2'}
          color={colors.black}
          weight={'medium'}
        />
        <CustomText
          text={t('profile.yourPigeon')}
          variant={'h6'}
          color={colors.darkGray}
          weight={'regular'}
        />
      </View>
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
    paddingHorizontal: normalizeSize(30),
  },
  textCenter: {
    alignItems: 'center',
  },
  avatarContainer: {
    marginTop: normalizeSize(60),
    alignContent: 'center',
    alignItems: 'center',
  },
});

export default ProfileView;
