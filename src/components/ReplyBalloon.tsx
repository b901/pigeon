import React, { useCallback } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import CustomText from '~components/CustomText';
import PaperClip from '~assets/icons/paperclip-message-reply.svg';
import Spacer from './Spacer';

type ReplyBalloonProps = {
  isMyBalloon: boolean;
  chatMemberName: string;
  message: {
    repliedToMessageId: string;
    textMessage: string;
    chatMember: string;
  };
  scrollToMessage: (index: string) => void;
};

const ReplyBalloon = ({
  message,
  scrollToMessage,
  isMyBalloon,
  chatMemberName,
}: ReplyBalloonProps) => {
  const handleScrollToMessage = useCallback(() => {
    scrollToMessage(message.repliedToMessageId);
  }, [message.repliedToMessageId, scrollToMessage]);

  const renderRepliedToName = useCallback(() => {
    if (chatMemberName === message.chatMember) {
      return `You replied to ${message.chatMember}`;
    }

    return `${chatMemberName} replied to ${message.chatMember}`;
  }, [chatMemberName, message.chatMember]);

  const renderTextMessageOrAttachmentPlaceholder = useCallback(() => {
    if (message.textMessage) {
      return message.textMessage;
    }

    return 'Message with attachment.';
  }, [message.textMessage]);

  const renderAttachmentIcon = useCallback(() => {
    if (!message.textMessage) {
      return (
        <>
          <PaperClip />
          <Spacer distance={'h6'} />
        </>
      );
    }
  }, [message.textMessage]);

  return (
    <View style={[styles.container, !isMyBalloon && styles.myBalloonContainer]}>
      {!isMyBalloon && (
        <View style={[styles.quoteLine, styles.theirBalloonQuoteLine]} />
      )}
      <CustomText
        variant={'h6'}
        text={renderRepliedToName()}
        weight={'regular'}
        color={colors.charcoalBlack}
        customStyle={[
          styles.chatMember,
          !isMyBalloon && styles.theirBalloonChatMember,
        ]}
      />
      <Pressable style={styles.balloon} onPress={handleScrollToMessage}>
        {renderAttachmentIcon()}
        <CustomText
          variant={'h6'}
          text={renderTextMessageOrAttachmentPlaceholder()}
          weight={'regular'}
          color={colors.charcoalBlack}
          numberOfLines={1}
        />
      </Pressable>
      {isMyBalloon && <View style={styles.quoteLine} />}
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
    paddingHorizontal: normalizeSize(20),
    paddingVertical: normalizeSize(5),
    justifyContent: 'flex-end',
  },
  myBalloonContainer: {
    justifyContent: 'flex-start',
  },
  balloon: {
    maxWidth: normalizeSize(270),
    borderRadius: normalizeSize(20),
    backgroundColor: colors.gray,
    paddingVertical: normalizeSize(10),
    paddingHorizontal: normalizeSize(20),
    flexDirection: 'row',
  },
  quoteLine: {
    width: normalizeSize(2),
    height: '100%',
    backgroundColor: colors.gray,
    marginLeft: normalizeSize(8),
  },
  theirBalloonQuoteLine: {
    marginLeft: 0,
    marginRight: normalizeSize(8),
  },
  chatMember: {
    position: 'absolute',
    top: normalizeSize(-20),
    right: normalizeSize(30),
  },
  theirBalloonChatMember: {
    right: 'auto',
    left: normalizeSize(30),
  },
});

export default ReplyBalloon;
