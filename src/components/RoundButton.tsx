import React, { useCallback } from 'react';
import { View, StyleSheet, Pressable, ActivityIndicator } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  interpolate,
} from 'react-native-reanimated';
import normalizeSize from '~utils/normalizeSize';
import { colors } from '~constants/colors';

interface RoundButtonProps {
  icon: React.FC<any>;
  backgroundColor: string;
  border?: boolean;
  dot?: boolean;
  onPress?: () => void;
  onPressIn?: () => void;
  onPressOut?: () => void;
  borderColor?: string;
  radius?: number;
  customStyle?: any;
  customIconStyle?: any;
  disabled?: boolean;
  loading?: boolean;
  shouldExpand?: boolean;
}

const RoundButton: React.FC<RoundButtonProps> = ({
  icon: Icon,
  backgroundColor,
  border,
  dot,
  onPress,
  onPressIn,
  onPressOut,
  borderColor,
  radius,
  customStyle,
  customIconStyle,
  disabled,
  loading,
  shouldExpand = false,
}) => {
  const animation = useSharedValue(0);

  const handlePressIn = useCallback(() => {
    animation.value = withSpring(1, { damping: 15 });
    onPressIn?.();
  }, [animation, onPressIn]);

  const handlePressOut = useCallback(() => {
    animation.value = withSpring(0, { damping: 15 });
    onPressOut?.();
  }, [animation, onPressOut]);

  const animatedStyle = useAnimatedStyle(() => {
    const scale = shouldExpand
      ? interpolate(animation.value, [0, 1], [1, 3])
      : 1;

    return {
      transform: [{ scale }],
    };
  });

  const renderIconOrLoading = () => {
    if (loading) {
      return <ActivityIndicator size={'small'} color={colors.white} />;
    } else if (Icon) {
      return <Icon style={customIconStyle} />;
    }
  };

  return (
    <Pressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}>
      <Animated.View
        style={[
          styles({ backgroundColor, border, borderColor, customRadius: radius })
            .container,
          customStyle,
          animatedStyle,
        ]}>
        {renderIconOrLoading()}
        {dot && <View style={styles({}).dot} />}
      </Animated.View>
    </Pressable>
  );
};

const styles = ({
  backgroundColor,
  border,
  borderColor,
  customRadius,
}: any) => {
  const radius = normalizeSize(customRadius) || normalizeSize(19);
  const dotRadius = normalizeSize(4);
  const angle = Math.PI / 4; // 45 degrees

  return StyleSheet.create({
    container: {
      width: radius * 2,
      height: radius * 2,
      borderRadius: radius,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor,
      borderWidth: border ? 1 : 0,
      borderColor: borderColor ? borderColor : colors.bluishWhiteDark,
      overflow: 'visible',
    },
    dot: {
      position: 'absolute',
      width: dotRadius * 2,
      height: dotRadius * 2,
      borderRadius: dotRadius,
      right: radius - radius * Math.cos(angle) - dotRadius,
      top: radius - radius * Math.sin(angle) - dotRadius,
      backgroundColor: colors.orange,
    },
  });
};

export default RoundButton;
