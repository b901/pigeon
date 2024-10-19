import React from 'react';
import { View, StyleSheet } from 'react-native';
import normalizeSize from '~utils/normalizeSize';
import { colors } from '~constants/colors';

const ChatCardSeparator = () => {
  return <View style={styles.container} />;
};

const styles = StyleSheet.create({
  container: {
    height: 1,
    width: '80%',
    backgroundColor: colors.bluishWhiteDark,
    alignSelf: 'center',
    marginVertical: normalizeSize(10),
  },
});

export default ChatCardSeparator;
