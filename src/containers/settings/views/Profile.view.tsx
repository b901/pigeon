import React, { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { View, StyleSheet, ScrollView, Pressable } from 'react-native';
import { launchImageLibrary, MediaType } from 'react-native-image-picker';
import { useNavigation } from '@react-navigation/native';
import CustomText from '~components/CustomText';
import Spacer from '~components/Spacer';
import ProfileImageSetter from '~components/ProfileImageSetter';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { getData, setData } from '~utils/asyncStorage';
import { ASYNC_STORAGE_KEYS } from '~constants/keys';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { RightArrow } from '~assets/icons';
import screens from '~constants/screens';

const imageOptions = {
  mediaType: 'photo' as MediaType,
  includeBase64: true,
};

const ProfileView = () => {
  useChangeAndroidNavBarColor();
  const navigation = useNavigation<any>();
  const [avatar, setAvatar] = useState<string>('');
  const [displayName, setDisplayName] = useState<string>('');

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

  useFocusEffect(
    useCallback(() => {
      const fetchProfile = async () => {
        const profileData = await getData(ASYNC_STORAGE_KEYS.PROFILE);
        setAvatar(profileData?.avatar);
        setDisplayName(profileData?.displayName);
      };

      fetchProfile();
    }, []),
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.avatarContainer}>
        <ProfileImageSetter
          handleSetAvatarImage={handleSetAvatarImage}
          avatar={avatar}
        />
      </View>

      <Spacer distance={'h5'} vertical />
      <Pressable
        onPress={() => navigation.navigate(screens.UPDATE_DISPLAY_NAME)}
        style={styles.boxContainer}>
        <View style={styles.boxTextContainer}>
          <CustomText
            text="Display Name"
            variant={'h4'}
            color={colors.black}
            weight={'medium'}
          />
        </View>
        <View style={styles.displayNameContainer}>
          <CustomText
            text={displayName}
            variant={'h4'}
            color={colors.darkGray}
            weight={'medium'}
          />
          <View style={styles.arrowContainer}>
            <RightArrow width={20} height={20} fill={colors.darkGray} />
          </View>
        </View>
      </Pressable>
      <Spacer distance={'h2'} vertical />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.offWhite,
    paddingHorizontal: normalizeSize(20),
  },
  scrollContainer: {},
  avatar: {
    width: normalizeSize(150),
    height: normalizeSize(150),
  },
  contentContainer: {
    paddingHorizontal: normalizeSize(30),
  },
  textCenter: {
    alignItems: 'center',
  },
  avatarContainer: {
    marginTop: normalizeSize(30),
    alignContent: 'center',
    alignItems: 'center',
  },
  boxContainer: {
    width: '100%',
    backgroundColor: colors.white,
    borderRadius: 15,
    paddingHorizontal: normalizeSize(16),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  boxTextContainer: {
    paddingVertical: normalizeSize(20),
  },
  inputContainer: {
    borderBottomWidth: 1,
    borderBottomColor: colors.black,
  },
  displayNameContainer: {
    paddingVertical: normalizeSize(15),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  arrowContainer: {
    marginLeft: normalizeSize(7.5),
  },
});

export default ProfileView;
