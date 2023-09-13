import React from 'react';
import { View, StyleSheet } from 'react-native';
import RoundButton from '~components/RoundButton';
import Avatar from '~components/Avatar';
import normalizeSize from '~utils/normalizeSize';
import { PenWriting } from '~assets/icons';
import { colors } from '~constants/colors';

interface ProfileImageSetterProps {
  handleSetAvatarImage: () => void;
  avatar?: string;
}

const ProfileImageSetter: React.FC<ProfileImageSetterProps> = ({
  handleSetAvatarImage,
  avatar,
}) => {
  return (
    <View>
      <Avatar
        avatar={require('~assets/images/bogdan.jpg')}
        firstName={'B'}
        lastName={'B'}
        variant={'h1'}
      />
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

const avatarWidth = normalizeSize(104);
const avatarRadius = avatarWidth / 2;
const buttonRadius = normalizeSize(45 / 2);
const angle = Math.PI / 4; // 45 degrees

const styles = StyleSheet.create({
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
