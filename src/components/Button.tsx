import React from 'react';
import {
  Pressable,
  StyleSheet,
  StyleProp,
  ViewStyle,
  ActivityIndicator,
  View,
} from 'react-native';
import normalizeSize from '~utils/normalizeSize';
import CustomText from '~components/CustomText';
import { colors } from '~constants/colors';

interface ButtonProps {
  label: string | React.ReactNode;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  primary?: boolean;
  secondary?: boolean;
  ternary?: boolean;
  dangerous?: boolean;
  overlay?: boolean;
  disabled?: boolean;
  loading?: boolean;
  rightIcon?: React.ReactNode;
  leftIcon?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  label,
  onPress,
  style,
  primary,
  secondary,
  ternary,
  dangerous,
  overlay,
  disabled,
  loading,
  rightIcon,
  leftIcon,
}) => {
  let buttonStyle: StyleProp<ViewStyle> = styles.button;
  let customTextProps: any = null;

  if (primary) {
    buttonStyle = [buttonStyle, styles.primary];
    customTextProps = {
      variant: 'h3',
      text: loading ? (
        <ActivityIndicator size={'small'} color={colors.white} />
      ) : (
        label
      ),
      weight: 'medium',
      color: colors.white,
    };
  }

  if (secondary) {
    buttonStyle = [buttonStyle, styles.secondary];
    customTextProps = {
      variant: 'h3',
      text: loading ? (
        <ActivityIndicator size={'small'} color={colors.white} />
      ) : (
        label
      ),
      weight: 'medium',
      color: colors.primaryBlue,
    };
  }

  if (ternary) {
    buttonStyle = [buttonStyle, styles.ternary];
    customTextProps = {
      variant: 'h3',
      text: loading ? (
        <ActivityIndicator size={'small'} color={colors.white} />
      ) : (
        label
      ),
      weight: 'medium',
      color: colors.white,
    };
  }

  if (dangerous) {
    buttonStyle = [buttonStyle, styles.dangerous];
    customTextProps = {
      variant: 'h3',
      text: loading ? (
        <ActivityIndicator size={'small'} color={colors.red} />
      ) : (
        label
      ),
      weight: 'medium',
      color: colors.red,
    };
  }

  if (overlay) {
    buttonStyle = styles.overlay;
    customTextProps = {
      variant: 'h5.5',
      text: loading ? (
        <ActivityIndicator size={'small'} color={colors.white} />
      ) : (
        label
      ),
      weight: 'medium',
      color: colors.white,
    };
  }

  if (disabled) {
    buttonStyle = [buttonStyle, styles.disabled];
    customTextProps = {
      variant: 'h3',
      text: label,
      weight: 'medium',
      color: colors.darkGray,
    };
  }

  return (
    <Pressable
      onPress={onPress}
      style={[buttonStyle, style]}
      disabled={disabled || loading}>
      {leftIcon && !loading && (
        <View style={styles.leftIconContainer}>{leftIcon}</View>
      )}
      <CustomText {...customTextProps} />
      {rightIcon && !loading && (
        <View style={styles.rightIconContainer}>{rightIcon}</View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    width: normalizeSize(320),
    height: normalizeSize(55),
    borderRadius: normalizeSize(20),
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    elevation: 10,
  },
  primary: {
    backgroundColor: colors.primaryBlue,
    shadowColor: colors.primaryBlue,
  },
  secondary: {
    backgroundColor: colors.secondaryBlue,
    shadowColor: colors.secondaryBlue,
  },
  ternary: {
    backgroundColor: colors.midnightBlue,
    shadowColor: colors.midnightBlue,
  },
  dangerous: {
    backgroundColor: colors.paleRed,
    shadowColor: colors.secondaryBlue,
  },
  overlay: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.green,
    paddingVertical: normalizeSize(15),
    paddingHorizontal: normalizeSize(20),
    borderRadius: 100,
    shadowColor: colors.green,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    elevation: 10,
  },
  disabled: {
    backgroundColor: colors.lightGray,
    shadowColor: colors.secondaryBlue,
  },
  rightIconContainer: {
    marginLeft: normalizeSize(7.5),
  },
  leftIconContainer: {
    marginRight: normalizeSize(7.5),
  },
});

export default Button;
