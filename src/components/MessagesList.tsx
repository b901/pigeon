import React, { useCallback } from 'react';
import { StyleSheet } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { usePushNotifications } from '~providers/PushNotificationsProvider';
import ChatHeaderComponent from '~components/ChatHeaderComponent';
import Balloon from '~components/Balloon';
import normalizeSize from '~utils/normalizeSize';

const MessagesList: React.FC<any> = ({
  messages,
  chatMember,
  onEndReached,
  isFetching,
  audioRecorderPlayer,
  selectMessages,
  selectedMessages,
  selectedMessagesLength,
}) => {
  const { arrivedMessageRendered } = usePushNotifications();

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
          selectedMessagesLength={selectedMessagesLength}
        />
      );
    },
    [
      audioRecorderPlayer,
      chatMember?.myDid,
      selectedMessagesLength,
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
      onEndReached={onEndReached}
      estimatedItemSize={normalizeSize(86)}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.contentContainer}
      data={messages}
      renderItem={renderBalloon}
      extraData={[selectedMessagesLength, chatMember?.status]}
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
