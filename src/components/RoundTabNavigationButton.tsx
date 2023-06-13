import React, { useState } from 'react';
import { StyleSheet, Pressable, Dimensions, Platform } from 'react-native';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';

interface RoundButtonProps {
  icon: React.FC;
}

export const RoundTabNavigationButton: React.FC<RoundButtonProps> = ({
  icon: Icon,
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
      onPress={() => {
        // Handle button press
      }}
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

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    backgroundColor: colors.primaryBlue,
    width: normalizeSize(84),
    height: normalizeSize(84),
    borderRadius: normalizeSize(84 / 2),
    bottom:
      Platform.OS === 'ios'
        ? normalizeSize(100 - 84 / 2)
        : normalizeSize(80 - 84 / 2),
    left: normalizeSize((Dimensions.get('window').width - 84) / 2),
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
});

export default RoundTabNavigationButton;
