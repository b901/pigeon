import React, { useState } from 'react';
import { StyleSheet, Pressable, Dimensions, Platform } from 'react-native';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';

interface RoundButtonProps {
  icon: React.FC;
  onPress: () => void;
}

export const RoundTabNavigationButton: React.FC<RoundButtonProps> = ({
  icon: Icon,
  onPress,
}) => {
  const [isPressed, setIsPressed] = useState(false);

  const handlePressIn = () => {
    setIsPressed(true);
  };

  const handlePressOut = () => {
    setIsPressed(false);
  };

  return (
    <Pressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={({ pressed }) => [
        styles.container,
        pressed || isPressed
          ? { backgroundColor: colors.primaryBlueDark }
          : null,
      ]}>
      {Icon && <Icon />}
    </Pressable>
  );
};

const BUTTON_DIAMETER = 70;

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    backgroundColor: colors.primaryBlue,
    width: normalizeSize(BUTTON_DIAMETER),
    height: normalizeSize(BUTTON_DIAMETER),
    borderRadius: normalizeSize(BUTTON_DIAMETER / 2),
    bottom:
      Platform.OS === 'ios'
        ? normalizeSize(80 - BUTTON_DIAMETER / 2)
        : normalizeSize(60 - BUTTON_DIAMETER / 2),
    left: (Dimensions.get('window').width - normalizeSize(BUTTON_DIAMETER)) / 2,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
});

export default RoundTabNavigationButton;
