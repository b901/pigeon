import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import RoundButton from '~components/RoundButton';
import normalizeSize from '~utils/normalizeSize';
import { PenWriting } from '~assets/icons';
import { colors } from '~constants/colors';

interface ProfileImageSetterProps {
  handleSetAvatarImage: () => void;
  avatar: string;
}

const ProfileImageSetter: React.FC<ProfileImageSetterProps> = ({
  handleSetAvatarImage,
  avatar,
}) => {
  return (
    <View style={styles.container}>
      <Image style={styles.avatar} source={{ uri: avatar }} />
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

const avatarWidth = normalizeSize(150);
const avatarRadius = normalizeSize(avatarWidth / 2);
const buttonRadius = normalizeSize(26);
const angle = Math.PI / 4; // 45 degrees

const styles = StyleSheet.create({
  container: {
    width: normalizeSize(avatarWidth),
    height: normalizeSize(avatarWidth),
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
});

export default ProfileImageSetter;
