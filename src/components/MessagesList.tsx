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

const MessagesList: React.FC<any> = ({
  chatMember,
  audioRecorderPlayer,
  selectMessages,
  selectedMessages,
  chatId,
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFocused]);

  const renderBalloon = useCallback(
    ({ item }: any) => {
      arrivedMessageRendered.current = true;

      return (
        <Balloon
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
    ],
  );

  return (
    <FlashList
      ListFooterComponent={ChatHeaderComponent}
      keyExtractor={(item: any) => item?._id}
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
