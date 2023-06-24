import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '~constants/colors';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';

const NotificationsView = () => {
  useChangeAndroidNavBarColor(colors.white);

  return (
    <View style={styles.container}>
      <View />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
});

export default NotificationsView;
