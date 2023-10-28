import React from 'react';
import { View, StyleSheet } from 'react-native';
import Avatar, { AvatarVariants } from '~components/Avatar';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';

type AvatarGroupVariants = AvatarVariants;

interface Profile {
  avatar?: any;
  displayName?: string;
}

interface AvatarsGroupProps {
  profile1: Profile;
  profile2: Profile;
  variant: AvatarGroupVariants;
}

const AVATAR_GROUP_SIZES = {
  h0: normalizeSize(132),
  h1: normalizeSize(104),
  h2: normalizeSize(80),
  h3: normalizeSize(69),
  h4: normalizeSize(55),
  h5: normalizeSize(45),
  h6: normalizeSize(39),
  h7: normalizeSize(30),
  h8: normalizeSize(24),
};

const PADDING_SIZES = {
  h0: normalizeSize(16),
  h1: normalizeSize(14),
  h2: normalizeSize(12),
  h3: normalizeSize(10),
  h4: normalizeSize(8),
  h5: normalizeSize(6),
  h6: normalizeSize(5),
  h7: normalizeSize(4),
  h8: normalizeSize(3),
};

const AvatarsGroup: React.FC<AvatarsGroupProps> = ({
  profile1,
  profile2,
  variant,
}) => {
  const style = styles(variant);

  return (
    <View style={style.avatarsContainer}>
      <Avatar
        avatar={profile1.avatar}
        displayName={profile1.displayName}
        variant={variant}
        customStyle={style.myAvatar}
      />
      <Avatar
        avatar={profile2.avatar}
        displayName={profile2.displayName}
        variant={variant}
        customStyle={style.theirAvatar}
      />
    </View>
  );
};

const styles = (variant: AvatarGroupVariants) => {
  const size = AVATAR_GROUP_SIZES[variant];
  const padding = PADDING_SIZES[variant];

  return StyleSheet.create({
    avatarsContainer: {
      backgroundColor: colors.paleBlue,
      alignItems: 'center',
      justifyContent: 'center',
      width: size * 2 + padding,
      height: size + 2 * padding,
      borderRadius: size / 2 + padding,
      padding: padding,
    },
    myAvatar: {
      position: 'absolute',
      zIndex: 1,
      right: size,
    },
    theirAvatar: {
      position: 'absolute',
      zIndex: 0,
      left: size,
    },
  });
};

export default AvatarsGroup;
