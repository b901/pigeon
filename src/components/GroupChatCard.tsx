import React from 'react';
import { View, Pressable, Image, StyleSheet } from 'react-native';
import normalizeSize from '~utils/normalizeSize';

export const GroupChatCard = () => {
  return (
    <Pressable style={styles.container}>
      <View style={styles.container} />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    height: normalizeSize(110),
    width: '100%',
  },
  image: {
    width: normalizeSize(55),
    height: normalizeSize(55),
    borderRadius: normalizeSize(55 / 2),
  },
});

export default GroupChatCard;
