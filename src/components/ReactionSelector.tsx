import React, { useCallback } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { reactToMessage } from '~utils/cryptographyHelpers';
import CustomText from '~components/CustomText';
import { useRealm } from '@realm/react';
import { useSocket } from '~providers/SocketProvider';

const REACTIONS_MAP = {
  like: '👍',
  love: '❤️',
  haha: '😂',
  wow: '😮',
  sad: '😢',
  angry: '😡',
  cool: '😎',
  dislike: '👎',
  nice: '🙌',
};

type ReactionType = keyof typeof REACTIONS_MAP | undefined;

type ReactionSelectorProps = {
  messageId: string;
  myDid: string;
  theirDid: string;
  setMessageIdToOpenReactionBox: (messageId: string) => void;
  initialReaction: ReactionType;
};

const ReactionSelector: React.FC<ReactionSelectorProps> = ({
  messageId,
  myDid,
  theirDid,
  setMessageIdToOpenReactionBox,
  initialReaction,
}) => {
  const realm = useRealm();
  const { socketSendMessage } = useSocket();

  const onReactionSelect = useCallback(
    async (emojiCode: ReactionType) => {
      try {
        await reactToMessage(
          realm,
          socketSendMessage,
          myDid,
          theirDid,
          messageId,
          (emojiCode = initialReaction === emojiCode ? undefined : emojiCode),
        );
        setMessageIdToOpenReactionBox('');
      } catch (error) {
        console.log('Error reacting to message:', error);
      }
    },
    [
      messageId,
      myDid,
      theirDid,
      realm,
      socketSendMessage,
      setMessageIdToOpenReactionBox,
      initialReaction,
    ],
  );

  return (
    <View style={styles.container}>
      <View style={styles.contentContainer}>
        {Object.entries(REACTIONS_MAP).map(([key, emoji]) => (
          <Pressable
            key={key}
            style={[
              styles.reactionButton,
              initialReaction === key && styles.selectedReactionButton,
            ]}
            onPress={() => onReactionSelect(key as ReactionType)}>
            <CustomText
              text={emoji}
              variant={'h4'}
              customStyle={styles.emoji}
            />
          </Pressable>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: normalizeSize(26),
  },
  contentContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    width: '100%',
    paddingVertical: normalizeSize(5),
    paddingHorizontal: normalizeSize(8),
    backgroundColor: colors.gray,
    borderRadius: normalizeSize(20),
  },
  reactionButton: {
    justifyContent: 'center',
    alignItems: 'center',
    width: normalizeSize(28),
    height: normalizeSize(28),
    borderRadius: normalizeSize(14),
  },
  selectedReactionButton: {
    backgroundColor: colors.darkGray,
  },
  emoji: {
    color: colors.black, // Hack to make the emoji solid color on Android
  },
});

export default ReactionSelector;
