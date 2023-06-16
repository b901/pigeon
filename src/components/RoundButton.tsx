import React from 'react';
import { View, StyleSheet } from 'react-native';
import normalizeSize from '~utils/normalizeSize';

interface RoundButtonProps {
  icon: React.FC;
  backgroundColor: string;
}

const RoundButton: React.FC<RoundButtonProps> = ({
  icon: Icon,
  backgroundColor,
}) => {
  return (
    <View style={styles(backgroundColor).container}>{Icon && <Icon />}</View>
  );
};

const styles = (backgroundColor: string) =>
  StyleSheet.create({
    container: {
      width: normalizeSize(52),
      height: normalizeSize(52),
      borderRadius: normalizeSize(52 / 2),
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor,
    },
  });

export default RoundButton;
