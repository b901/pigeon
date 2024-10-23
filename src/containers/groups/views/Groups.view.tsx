import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { colors } from '~constants/colors';

const GroupsView = () => {
  useChangeAndroidNavBarColor();

  return (
    <View style={styles.container}>
      <Text>Groups</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default GroupsView;
