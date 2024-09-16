import React, { useCallback } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import CustomText from '~components/CustomText';

type ReplyBalloonProps = {
  message: { _id: string; text: string; chatMember: string };
  scrollToMessage: (index: string) => void;
};

const ReplyBalloon = ({ message, scrollToMessage }: ReplyBalloonProps) => {
  const handleScrollToMessage = useCallback(() => {
    scrollToMessage(message._id);
  }, [message._id, scrollToMessage]);

  return (
    <View style={styles.container}>
      <CustomText
        variant={'h6'}
        text={`You replied to ${message.chatMember}`}
        weight={'regular'}
        color={colors.charcoalBlack}
        customStyle={styles.chatMember}
      />
      <Pressable style={styles.balloon} onPress={handleScrollToMessage}>
        <CustomText
          variant={'h6'}
          text={message.text}
          weight={'regular'}
          color={colors.charcoalBlack}
          numberOfLines={1}
        />
      </Pressable>
      <View style={styles.quoteLine} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: colors.white,
    flexDirection: 'row',
    marginTop: normalizeSize(40),
    marginBottom: normalizeSize(-10),
    paddingHorizontal: normalizeSize(30),
    paddingVertical: normalizeSize(5),
    justifyContent: 'flex-end',
  },
  balloon: {
    maxWidth: normalizeSize(270),
    borderRadius: normalizeSize(20),
    backgroundColor: colors.gray,
    paddingVertical: normalizeSize(10),
    paddingHorizontal: normalizeSize(20),
  },
  quoteLine: {
    width: normalizeSize(2),
    height: '100%',
    backgroundColor: colors.gray,
    marginLeft: normalizeSize(8),
  },
  chatMember: {
    position: 'absolute',
    top: normalizeSize(-20),
    right: normalizeSize(30),
  },
});

export default ReplyBalloon;
