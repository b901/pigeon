import React, { useCallback } from 'react';
import { StyleSheet } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import ChatHeaderComponent from '~components/ChatHeaderComponent';
import Balloon from '~components/Balloon.tsx';
import normalizeSize from '~utils/normalizeSize';

const MessagesList: React.FC<any> = ({
  messages,
  chatMember,
  onEndReached,
  isFetching,
  audioRecorderPlayer,
  selectMessages,
  selectedMessagesLength,
}) => {
  const renderBalloon = useCallback(
    ({ item }: any) => {
      return (
        <Balloon
          message={item}
          isMyBalloon={chatMember?.myDid === item.didCommMessage.from}
          audioRecorderPlayer={audioRecorderPlayer}
          selectMessages={selectMessages}
          selectedMessagesLength={selectedMessagesLength}
        />
      );
    },
    [
      audioRecorderPlayer,
      chatMember?.myDid,
      selectedMessagesLength,
      selectMessages,
    ],
  );

  return (
    <FlashList
      ListFooterComponent={ChatHeaderComponent}
      keyExtractor={(item: any) => item?.didCommMessage.id}
      inverted
      refreshing={isFetching}
      onEndReachedThreshold={0.01}
      onEndReached={onEndReached}
      estimatedItemSize={normalizeSize(86)}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.contentContainer}
      data={messages}
      renderItem={renderBalloon}
      extraData={selectedMessagesLength}
    />
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    paddingHorizontal: normalizeSize(30),
    paddingTop: normalizeSize(30),
    paddingBottom: normalizeSize(30),
  },
});

export default MessagesList;
