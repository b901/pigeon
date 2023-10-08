import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import CustomText from '~components/CustomText';
import ProfileListItem from '~components/ProfileListItem';
import Spacer from '~components/Spacer';
import { Cloud, QRCode, LogOut } from '~assets/icons';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import SCREENS from '~constants/screens';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { FlashList } from '@shopify/flash-list';
import ProfileImageSetter from '~components/ProfileImageSetter';
import { useProfile } from '~providers/ProfileProvider';

interface IListItem {
  itemName: string;
  icon: React.FC;
  text: string;
  isLast?: boolean;
}

const LIST_ITEMS = [
  {
    itemName: 'backups',
    icon: Cloud,
    text: 'Backups',
  },
  {
    itemName: 'deleteAccount',
    icon: QRCode,
    text: 'Delete account',
  },
  {
    itemName: 'logout',
    icon: LogOut,
    text: 'Logout',
    isLast: true,
  },
];

const ProfileView = () => {
  useChangeAndroidNavBarColor();
  const navigation = useNavigation<any>();
  const { profile } = useProfile();

  const renderItem = ({ item, index }: { item: IListItem; index: number }) => {
    let onPress = () => {};

    if (item.itemName === 'backups') {
      onPress = () => navigation.navigate(SCREENS.BACKUPS);
    } else if (item.itemName === 'deleteAccount') {
      onPress = () => {}; // TODO: Implementiraj ovo kasnije
    } else if (item.itemName === 'logout') {
      onPress = () => {}; // TODO: Implementiraj ovo kasnije
    }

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
    <View style={styles.container}>
      <ProfileImageSetter
        handleSetAvatarImage={() => {}}
        avatar={profile?.avatar}
      />
      <Spacer distance={'h5'} vertical />
      <CustomText
        text={profile?.displayName}
        variant={'h2'}
        color={colors.black}
        weight={'medium'}
      />
      <CustomText
        text={'Your Pigeon profile'}
        variant={'h6'}
        color={colors.darkGray}
        weight={'regular'}
      />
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
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    alignItems: 'center',
  },
  avatar: {
    width: normalizeSize(150),
    height: normalizeSize(150),
  },
  listStyle: { width: '100%', height: '100%' },
  contentContainer: {
    paddingHorizontal: normalizeSize(30),
  },
});

export default ProfileView;
