import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import normalizeSize from '~utils/normalizeSize';
import { colors } from '~constants/colors';

interface RoundButtonProps {
  icon: React.FC;
  backgroundColor: string;
  border?: boolean;
  dot?: boolean;
  onPress?: () => void;
  borderColor?: string;
}

const RoundButton: React.FC<RoundButtonProps> = ({
  icon: Icon,
  backgroundColor,
  border,
  dot,
  onPress,
  borderColor,
}) => {
  return (
    <Pressable onPress={onPress}>
      <View style={styles(backgroundColor, border, borderColor).container}>
        {Icon && <Icon />}
        {dot && <View style={styles().dot} />}
      </View>
    </Pressable>
  );
};

const radius = normalizeSize(26);
const dotRadius = normalizeSize(4);
const angle = Math.PI / 4; // 45 degrees

const styles = (
  backgroundColor?: string,
  border?: boolean,
  borderColor?: string,
) =>
  StyleSheet.create({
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

export default RoundButton;
