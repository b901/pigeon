import React, { useCallback, useEffect } from 'react';
import { StyleSheet } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { usePushNotifications } from '~providers/PushNotificationsProvider';
import ChatHeaderComponent from '~components/ChatHeaderComponent';
import Balloon from '~components/Balloon';
import normalizeSize from '~utils/normalizeSize';
import { useChatsAndGroups } from '~providers/ChatsAndGroupsProvider';
import { useRealm } from '@realm/react';
import { REALM_SCHEMA_NAMES } from '~constants/keys';
import { useIsFocused } from '@react-navigation/native';
import { generateNewUUID } from '~utils/cryptographyHelpers';

type MessagesListProps = {
  chatMember: any;
  audioRecorderPlayer: any;
  selectMessages: any;
  selectedMessages: any;
  chatId: string;
  setMessageToReply: (
    message: { id: string; textMessage: string } | null,
  ) => void;
};

const MessagesList: React.FC<MessagesListProps> = ({
  chatMember,
  audioRecorderPlayer,
  selectMessages,
  selectedMessages,
  chatId,
  setMessageToReply,
}) => {
  const realm = useRealm();
  const { arrivedMessageRendered } = usePushNotifications();
  const {
    chatMessages,
    isFetching,
    fetchPaginatedMessages,
    initializeChatMessages,
    reset,
  } = useChatsAndGroups();
  const isFocused = useIsFocused();

  const handleFetchPaginatedMessages = useCallback(() => {
    fetchPaginatedMessages(chatId);
  }, [fetchPaginatedMessages, chatId]);

  useEffect(() => {
    try {
      const messages = realm
        .objects(REALM_SCHEMA_NAMES.MESSAGE)
        .filtered(`chatId == "${chatId}"`);

      const totalMessages = messages.length;
      const startIndex = Math.max(totalMessages - 20, 0);
      const latestMessages = messages
        .slice(startIndex, totalMessages)
        .reverse();

      initializeChatMessages([...latestMessages]);
    } catch (error) {
      console.log(error);
    }
  }, [chatId, realm, initializeChatMessages]);

  useEffect(() => {
    if (isFocused) {
      reset();
    }
  }, [isFocused, reset]);

  const renderBalloon = useCallback(
    ({ item }: any) => {
      if (!item.isValid()) {
        // TODO: Realm has an issue with deletion: https://github.com/realm/realm-js/issues/6872
        //       Realm is a zero copy system. An object should be properly ref-counted when used so that it's always valid.
        //       The "correct" solution would be to fix/patch realm or so that deletions are "lazy" and only proceed when all refs are freed up.
        return null;
      }

      arrivedMessageRendered.current = true;

      return (
        <Balloon
          setMessageToReply={setMessageToReply}
          message={item}
          isMyBalloon={chatMember?.myDid === item.didCommMessage.from}
          audioRecorderPlayer={audioRecorderPlayer}
          selectMessages={selectMessages}
          selectedMessages={selectedMessages}
        />
      );
    },
    [
      audioRecorderPlayer,
      chatMember,
      selectMessages,
      selectedMessages,
      arrivedMessageRendered,
      setMessageToReply,
    ],
  );

  return (
    <FlashList
      ListFooterComponent={ChatHeaderComponent}
      keyExtractor={(item: any) =>
        item?.isValid() ? item?._id : generateNewUUID()
      }
      inverted
      refreshing={isFetching}
      onEndReachedThreshold={0.01}
      onEndReached={handleFetchPaginatedMessages}
      estimatedItemSize={normalizeSize(86)}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.contentContainer}
      data={chatMessages}
      renderItem={renderBalloon}
      extraData={[selectedMessages.length, chatMember?.status]}
    />
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    paddingTop: normalizeSize(30),
    paddingBottom: normalizeSize(30),
  },
});

export default MessagesList;
