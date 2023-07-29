import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import RoundButton from '~components/RoundButton';
import normalizeSize from '~utils/normalizeSize';
import { PenWriting, AvatarPlaceholder } from '~assets/icons';
import { colors } from '~constants/colors';
import CustomText from '~components/CustomText';

interface ProfileImageSetterProps {
  handleSetAvatarImage: () => void;
  avatar: string;
}

const ProfileImageSetter: React.FC<ProfileImageSetterProps> = ({
  handleSetAvatarImage,
  avatar,
}) => {
  return (
    <View style={[styles.container, avatar ? styles.shadow : undefined]}>
      {avatar ? (
        <Image style={styles.avatar} source={{ uri: avatar }} />
      ) : (
        <View style={styles.avatarPlaceholderContainer}>
          <CustomText
            variant={'h1'}
            text={'BB'}
            weight={'regular'}
            color={colors.white}
          />
        </View>
      )}
      <View style={styles.buttonContainer}>
        <RoundButton
          onPress={handleSetAvatarImage}
          backgroundColor={colors.midnightBlue}
          icon={PenWriting}
          border
          borderColor={colors.white}
        />
      </View>
    </View>
  );
};

const avatarWidth = normalizeSize(120);
const avatarRadius = avatarWidth / 2;
const buttonRadius = normalizeSize(26);
const angle = Math.PI / 4; // 45 degrees

const styles = StyleSheet.create({
  shadow: {
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.34,
    shadowRadius: 6.27,
    elevation: 10,
  },
  container: {
    width: avatarWidth,
    height: avatarWidth,
    backgroundColor: colors.white,
    borderRadius: avatarRadius,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: avatarRadius,
  },
  buttonContainer: {
    position: 'absolute',
    width: buttonRadius * 2,
    height: buttonRadius * 2,
    borderRadius: buttonRadius,
    right:
      avatarRadius -
      buttonRadius -
      (avatarRadius - buttonRadius / 2) * Math.cos(angle),
    bottom:
      avatarRadius -
      buttonRadius -
      (avatarRadius - buttonRadius / 2) * Math.sin(angle),
    zIndex: 1,
  },
  avatarPlaceholderContainer: {
    width: avatarWidth,
    height: avatarWidth,
    borderRadius: avatarRadius,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.pigeonBlue,
  },
});

export default ProfileImageSetter;
