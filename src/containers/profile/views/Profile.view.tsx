import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { FlashList } from '@shopify/flash-list';
import { launchImageLibrary, MediaType } from 'react-native-image-picker';
import CustomText from '~components/CustomText';
import ProfileListItem from '~components/ProfileListItem';
import Spacer from '~components/Spacer';
import ProfileImageSetter from '~components/ProfileImageSetter';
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
  LockProfile,
} from '~assets/icons';
import { colors } from '~constants/colors';
import SCREENS from '~constants/screens';
import normalizeSize from '~utils/normalizeSize';
import { getData, setData } from '~utils/asyncStorage';
import { ASYNC_STORAGE_KEYS } from '~constants/keys';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';

const imageOptions = {
  mediaType: 'photo' as MediaType,
  includeBase64: true,
};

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
  useChangeAndroidNavBarColor();
  const navigation = useNavigation<any>();
  const [avatar, setAvatar] = useState<any>('');
  const [displayName, setDisplayName] = useState('');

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

  const handleSetAvatarImage = async () => {
    const result = await launchImageLibrary(imageOptions);
    if (result.assets) {
      const imageUrl = `data:${result.assets[0].type};base64,${result.assets[0].base64}`;
      setAvatar(imageUrl);
      await setData(ASYNC_STORAGE_KEYS.PROFILE, {
        displayName,
        avatar: imageUrl,
      });
    }
  };

  useEffect(() => {
    const fetchProfile = async () => {
      const profileData = await getData(ASYNC_STORAGE_KEYS.PROFILE);
      setAvatar(profileData?.avatar);
      setDisplayName(profileData?.displayName);
    };

    fetchProfile();
  }, []);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.avatarContainer}>
        <ProfileImageSetter
          handleSetAvatarImage={handleSetAvatarImage}
          avatar={avatar}
        />
      </View>

      <Spacer distance={'h5'} vertical />
      <View style={styles.textCenter}>
        <CustomText
          text={displayName}
          variant={'h2'}
          color={colors.black}
          weight={'medium'}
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
