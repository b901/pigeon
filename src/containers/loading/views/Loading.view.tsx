import React from 'react';
import { StyleSheet, View, ActivityIndicator } from 'react-native';
import { colors } from '~constants/colors.ts';

const LoadingView: React.FC = () => {
  return (
    <View style={styles.container}>
      <ActivityIndicator size={'large'} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white,
  },
});

export default LoadingView;
