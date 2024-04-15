import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { colors } from '~constants/colors.ts';

const LoadingOverlay = () => {
  return (
    <View style={styles.container}>
      <ActivityIndicator size={'large'} color={colors.primaryBlue} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default LoadingOverlay;
