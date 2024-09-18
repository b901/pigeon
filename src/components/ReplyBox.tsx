import React, { useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import CustomText from '~components/CustomText';
import normalizeSize from '~utils/normalizeSize';
import { colors } from '~constants/colors';
import IconButton from '~components/IconButton';
import { Cancel } from '~assets/icons';

type ReplyBoxProps = {
  message: string;
  name: string;
  setRepliedToMessage: (
    message: { _id: string; text: string; chatMember: string } | null,
  ) => void;
};

const ReplyBox = ({ message, name, setRepliedToMessage }: ReplyBoxProps) => {
  const handleCancel = useCallback(() => {
    setRepliedToMessage(null);
  }, [setRepliedToMessage]);

  return (
    <View style={styles.container}>
      <View>
        <CustomText
          text={`Replying to ${name}`}
          variant={'h6'}
          color={colors.midGray}
          weight={'regular'}
        />
        <CustomText
          text={message}
          variant={'h6'}
          color={colors.shadowBlue}
          weight={'regular'}
          numberOfLines={1}
          customStyle={styles.messageText}
        />
      </View>
      <IconButton icon={Cancel} onPress={handleCancel} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: normalizeSize(68),
    backgroundColor: colors.tertiaryBlue,
    paddingHorizontal: normalizeSize(20),
    paddingTop: normalizeSize(13),
    paddingBottom: normalizeSize(15),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  messageText: {
    maxWidth: '95%',
  },
});

export default ReplyBox;
