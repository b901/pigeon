import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import CustomText from '~components/CustomText';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import RippleEffect from '~components/RippleEffect';

type AvatarVariants =
  | 'h0'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'h7'
  | 'h8';

type TextVariants =
  | 'h0'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'h7'
  | 'h8';

interface Props {
  avatar?: any;
  firstName?: string;
  lastName?: string;
  variant: AvatarVariants;
  customStyle?: any;
  placeholder?: boolean;
}

const AVATAR_SIZES = {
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

const SHADOW_SIZES = {
  h0: normalizeSize(14),
  h1: normalizeSize(12),
  h2: normalizeSize(10),
  h3: normalizeSize(9),
  h4: normalizeSize(8),
  h5: normalizeSize(7),
  h6: normalizeSize(6),
  h7: normalizeSize(5),
  h8: normalizeSize(4),
};

const TEXT_VARIANTS = {
  h0: 'h0' as TextVariants,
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
  placeholder,
}) => {
  const style = styles(variant);

  if (placeholder) {
    return (
      <View style={[style.container, customStyle]}>
        <Image
          source={require('~/assets/images/avatarPlaceholder.jpeg')}
          style={style.image}
        />
        {/*<RippleEffect variant={variant} />*/}
      </View>
    );
  } else if (avatar) {
    if (typeof avatar === 'string') {
      return (
        <View style={[style.container, customStyle]}>
          <Image source={{ uri: avatar }} style={style.image} />
          {/*<RippleEffect variant={variant} />*/}
        </View>
      );
    }
    return (
      <View style={[style.container, customStyle]}>
        <Image source={avatar} style={style.image} />
        {/*<RippleEffect variant={variant} />*/}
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
