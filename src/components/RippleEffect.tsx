import React, { useEffect } from 'react';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { StyleSheet } from 'react-native';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';

const RIPPLE_EFFECT_SIZES = {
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

type RippleEffectVariants =
  | 'h0'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'h7'
  | 'h8';

const Ring = ({
  delay,
  variant,
}: {
  delay: number;
  variant: RippleEffectVariants;
}) => {
  const ring = useSharedValue(RIPPLE_EFFECT_SIZES[variant]);

  const ringStyle = useAnimatedStyle(() => {
    return {
      width: ring.value,
      height: ring.value,
      borderRadius: ring.value / 2,
      borderColor: colors.washedBlue,
      borderWidth: 1,
      opacity: interpolate(
        ring.value,
        [RIPPLE_EFFECT_SIZES[variant], RIPPLE_EFFECT_SIZES[variant] * 1.8],
        [1, 0],
      ),
      transform: [
        {
          scale: interpolate(
            ring.value,
            [RIPPLE_EFFECT_SIZES[variant], RIPPLE_EFFECT_SIZES[variant] * 1.8],
            [1, 1],
          ),
        },
      ],
    };
  });

  useEffect(() => {
    ring.value = withDelay(
      delay,
      withRepeat(
        withTiming(RIPPLE_EFFECT_SIZES[variant] * 1.8, {
          duration: 4000,
        }),
        -1,
        false,
      ),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <Animated.View style={[styles.ring, ringStyle]} />;
};

const RippleEffect = ({ variant }: { variant: RippleEffectVariants }) => {
  return (
    <>
      <Ring delay={0} variant={variant} />
      <Ring delay={1000} variant={variant} />
      <Ring delay={2000} variant={variant} />
      <Ring delay={3000} variant={variant} />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
  },
  ring: {
    position: 'absolute',
    width: 132,
    height: 132,
    borderRadius: 132 / 2,
    borderColor: colors.midGray,
    borderWidth: 1,
    zIndex: -1,
  },
});

export default RippleEffect;
