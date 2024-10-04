import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '~constants/colors';

interface ProgressBarProps {
  progress: number;
  width: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress, width }) => {
  return (
    <View style={styles(progress, width).container}>
      <View style={styles(progress).bar} />
    </View>
  );
};

const styles = (progress: number, width?: number) =>
  StyleSheet.create({
    container: {
      height: 10,
      width,
      backgroundColor: colors.lightGray,
      borderRadius: 5,
      overflow: 'hidden',
    },
    bar: {
      height: '100%',
      backgroundColor: colors.pigeonBlue,
      width: `${progress * 100}%`,
    },
  });

export default ProgressBar;
