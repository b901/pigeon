import React, { useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet, ActivityIndicator } from 'react-native';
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
  setRepliedToMessage: (
    message: { _id: string; text: string; chatMember: string } | null,
  ) => void;
};

const MessagesList: React.FC<MessagesListProps> = ({
  chatMember,
  audioRecorderPlayer,
  selectMessages,
  selectedMessages,
  chatId,
  setRepliedToMessage,
}) => {
  const [highlightedMessageId, setHighlightedMessageId] = useState<
    string | null
  >(null);
  const [scrollToIndex, setScrollToIndex] = useState<number | null>(null);
  const messagesListRef = useRef<FlashList<any>>(null);
  const realm = useRealm();
  const { arrivedMessageRendered } = usePushNotifications();
  const {
    chatMessages,
    isFetching,
    fetchPaginatedMessages,
    initializeChatMessages,
    reset,
    findMessage,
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

  const scrollToMessage = useCallback(
    async (messageId: string) => {
      try {
        const result = await findMessage(chatId, messageId);
        if (result) {
          setScrollToIndex(result.index);
          setHighlightedMessageId(messageId);
        }
      } catch (error) {
        console.error('Error finding message:', error);
      }
    },
    [findMessage, chatId],
  );

  useEffect(() => {
    if (scrollToIndex !== null) {
      messagesListRef.current?.scrollToIndex({
        index: scrollToIndex,
        animated: false,
      });
      setScrollToIndex(null);
    }
  }, [scrollToIndex]);

  useEffect(() => {
    if (highlightedMessageId !== null) {
      const timer = setTimeout(() => {
        setHighlightedMessageId(null);
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, [highlightedMessageId]);

  const renderBalloon = useCallback(
    ({ item }: { item: any }) => {
      if (!item.isValid()) {
        return null;
      }

      arrivedMessageRendered.current = true;

      return (
        <Balloon
          scrollToMessage={scrollToMessage}
          setRepliedToMessage={setRepliedToMessage}
          message={item}
          shouldHighlight={highlightedMessageId === item._id}
          isMyBalloon={chatMember?.myDid === item.didCommMessage.from}
          chatMember={chatMember}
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
      setRepliedToMessage,
      scrollToMessage,
      highlightedMessageId,
    ],
  );

  const renderFooter = useCallback(() => {
    if (isFetching) {
      return <ActivityIndicator size="large" color="#0000ff" />;
    }
    return null;
  }, [isFetching]);

  return (
    <FlashList
      ref={messagesListRef}
      ListFooterComponent={ChatHeaderComponent}
      ListHeaderComponent={renderFooter}
      keyExtractor={(item: any) =>
        item?.isValid() ? item?._id : generateNewUUID()
      }
      inverted
      refreshing={isFetching}
      onEndReachedThreshold={0.01}
      onEndReached={handleFetchPaginatedMessages}
      estimatedItemSize={normalizeSize(117)}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.contentContainer}
      data={chatMessages}
      renderItem={renderBalloon}
      extraData={[
        selectedMessages.length,
        chatMember?.status,
        highlightedMessageId,
      ]}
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
