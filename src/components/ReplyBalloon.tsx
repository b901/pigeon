import React from 'react';
import { View, StyleSheet, Text } from 'react-native';

type ReplyBalloonProps = {
  message?: string;
};

const ReplyBalloon = ({ message }: ReplyBalloonProps) => {
  return (
    <View style={styles.container}>
      <Text>ReplyBox</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
});

export default ReplyBalloon;
