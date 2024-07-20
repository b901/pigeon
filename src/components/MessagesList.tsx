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
}) => {
  const renderBalloon = useCallback(
    ({ item }: any) => {
      return (
        <Balloon
          message={item.didCommMessage.body.textMessage}
          messageTime={item.didCommMessage.created_time}
          attachments={item.didCommMessage.attachments}
          isMyBalloon={chatMember?.myDid === item.didCommMessage.from}
          audioRecorderPlayer={audioRecorderPlayer}
        />
      );
    },
    [audioRecorderPlayer, chatMember?.myDid],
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
