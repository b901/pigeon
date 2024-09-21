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
    message: {
      repliedToMessageId: string;
      textMessage: string;
      chatMember: string;
    } | null,
  ) => void;
};

const ReplyBox = ({ message, name, setRepliedToMessage }: ReplyBoxProps) => {
  const handleCancel = useCallback(() => {
    setRepliedToMessage(null);
  }, [setRepliedToMessage]);

  const renderMessageOrAttachmentPlaceholder = useCallback(() => {
    if (message) {
      return (
        <CustomText
          text={message}
          variant={'h6'}
          color={colors.shadowBlue}
          weight={'regular'}
          numberOfLines={1}
          customStyle={styles.messageText}
        />
      );
    }
    return (
      <CustomText
        text={'Message with attachment.'}
        variant={'h6'}
        color={colors.shadowBlue}
        weight={'regular'}
      />
    );
  }, [message]);

  return (
    <View style={styles.container}>
      <View>
        <CustomText
          text={`Replying to ${name}`}
          variant={'h6'}
          color={colors.midGray}
          weight={'regular'}
        />
        {renderMessageOrAttachmentPlaceholder()}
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
