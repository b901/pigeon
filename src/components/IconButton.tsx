import React from 'react';
import { Pressable, StyleSheet, ViewStyle } from 'react-native';

interface IconButtonProps {
  icon: React.FC;
  onPress?: () => void;
  style?: ViewStyle;
  disabled?: boolean;
  opacityPressed?: boolean;
}

const IconButton: React.FC<IconButtonProps> = ({
  icon: Icon,
  onPress,
  style,
  disabled,
  opacityPressed,
}) => {
  return (
    <Pressable
      style={({ pressed }) => [
        style,
        opacityPressed && pressed
          ? styles.opacityPressed
          : styles.opacityNormal,
      ]}
      onPress={onPress}
      hitSlop={20}
      disabled={disabled}>
      {Icon && <Icon />}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  opacityPressed: {
    opacity: 0.4,
  },
  opacityNormal: {
    opacity: 1,
  },
});

export default IconButton;
