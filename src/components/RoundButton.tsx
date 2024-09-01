import React, { useEffect } from 'react';
import { View, StyleSheet, Pressable, ActivityIndicator } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  withRepeat,
  Easing,
  withSequence,
} from 'react-native-reanimated';
import normalizeSize from '~utils/normalizeSize';
import { colors } from '~constants/colors';
import AudioRecorderPlayer from 'react-native-audio-recorder-player';

interface RoundButtonProps {
  icon: React.FC<any>;
  backgroundColor: string;
  border?: boolean;
  dot?: boolean;
  onPress?: () => void;
  borderColor?: string;
  radius?: number;
  customStyle?: any;
  customIconStyle?: any;
  customChangedIconStyle?: any;
  disabled?: boolean;
  loading?: boolean;
  changedIcon?: React.FC<any>;
  startAnimation?: boolean;
  audioRecorderPlayer?: AudioRecorderPlayer;
}

const RoundButton: React.FC<RoundButtonProps> = ({
  icon: Icon,
  backgroundColor,
  border,
  dot,
  onPress,
  borderColor,
  radius,
  customStyle,
  customIconStyle,
  customChangedIconStyle,
  disabled,
  loading,
  changedIcon: IconChanged,
  startAnimation,
  audioRecorderPlayer,
}) => {
  const handleOnPress = () => {
    audioRecorderPlayer?.setSubscriptionDuration(0.5);
    onPress?.();
  };

  const pulseAnimation = useSharedValue(1);

  useEffect(() => {
    if (startAnimation) {
      pulseAnimation.value = withRepeat(
        withSequence(
          withTiming(1.2, {
            duration: 200,
            easing: Easing.bezier(0.25, 0.1, 0.25, 1),
          }),
          withTiming(1, {
            duration: 200,
            easing: Easing.bezier(0.25, 0.1, 0.25, 1),
          }),
          withTiming(1.1, {
            duration: 200,
            easing: Easing.bezier(0.25, 0.1, 0.25, 1),
          }),
          withTiming(1, {
            duration: 200,
            easing: Easing.bezier(0.25, 0.1, 0.25, 1),
          }),
        ),
        -1,
        true,
      );
    } else {
      pulseAnimation.value = 1;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startAnimation]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: pulseAnimation.value }],
    };
  });

  const renderIconOrLoading = () => {
    if (loading) {
      return <ActivityIndicator size={'small'} color={colors.white} />;
    } else if (Icon) {
      if (startAnimation && IconChanged) {
        return <IconChanged style={customChangedIconStyle} />;
      }
      return <Icon style={customIconStyle} />;
    }
  };

  return (
    <Pressable onPress={handleOnPress} disabled={disabled}>
      <Animated.View
        style={[
          styles({
            backgroundColor,
            border,
            borderColor,
            customRadius: radius,
          }).container,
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
    paperPlaneIcon: {
      marginRight: 3,
      marginTop: 3,
    },
  });
};

export default RoundButton;
