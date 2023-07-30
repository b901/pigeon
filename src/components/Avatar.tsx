import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import CustomText from '~components/CustomText';
import { colors } from '~constants/colors';

type AvatarVariants = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'h7' | 'h8';

type TextVariants = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'h7' | 'h8';

interface Props {
  avatar?: any;
  firstName?: string;
  lastName?: string;
  variant: AvatarVariants;
  customStyle?: any;
}

const AVATAR_SIZES = {
  h1: 104,
  h2: 80,
  h3: 69,
  h4: 55,
  h5: 45,
  h6: 39,
  h7: 30,
  h8: 24,
};

const SHADOW_SIZES = {
  h1: 12,
  h2: 10,
  h3: 9,
  h4: 8,
  h5: 7,
  h6: 6,
  h7: 5,
  h8: 4,
};

const TEXT_VARIANTS = {
  h1: 'h1' as TextVariants,
  h2: 'h2' as TextVariants,
  h3: 'h3' as TextVariants,
  h4: 'h4' as TextVariants,
  h5: 'h5' as TextVariants,
  h6: 'h6' as TextVariants,
  h7: 'h7' as TextVariants,
  h8: 'h8' as TextVariants,
};

const Avatar: React.FC<Props> = ({
  avatar,
  firstName,
  lastName,
  variant,
  customStyle,
}) => {
  const style = styles(variant);

  if (avatar) {
    return (
      <View style={[style.container, customStyle]}>
        <Image source={avatar} style={style.image} />
      </View>
    );
  }

  return (
    <View style={[style.container, style.placeholder, customStyle]}>
      <CustomText
        variant={TEXT_VARIANTS[variant]}
        color={colors.white}
        text={`${firstName && firstName[0]}${lastName && lastName[0]}`}
        weight={'regular'}
      />
    </View>
  );
};

const styles = (variant: AvatarVariants) => {
  const size = AVATAR_SIZES[variant];
  const shadow = SHADOW_SIZES[variant];

  return StyleSheet.create({
    container: {
      justifyContent: 'center',
      alignItems: 'center',
      width: size,
      height: size,
      borderRadius: size / 2,
      shadowColor: colors.black,
      shadowOffset: {
        width: 0,
        height: shadow,
      },
      shadowOpacity: 0.5,
      shadowRadius: shadow,
      elevation: shadow,
      backgroundColor: colors.white,
    },
    image: {
      width: '100%',
      height: '100%',
      resizeMode: 'cover',
      borderRadius: size / 2,
    },
    placeholder: {
      backgroundColor: colors.pigeonBlue,
    },
  });
};

export default Avatar;
