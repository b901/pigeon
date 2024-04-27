import React from 'react';
import { StyleSheet } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import ChatHeaderComponent from '~components/ChatHeaderComponent';
import MyBalloon from '~components/MyBalloon';
import TheirBalloon from '~components/TheirBalloon';
import normalizeSize from '~utils/normalizeSize';

const MessagesList: React.FC<any> = ({
  messages,
  chatMember,
  onEndReached,
  isFetching,
}) => {
  const renderBalloon = ({ item }: any) => {
    if (chatMember.myDid === item.didCommMessage.from) {
      return (
        <MyBalloon
          message={item.didCommMessage.body.textMessage}
          messageTime={item.didCommMessage.created_time}
          attachments={item.didCommMessage.attachments}
        />
      );
    }
    return (
      <TheirBalloon
        message={item.didCommMessage.body.textMessage}
        messageTime={item.didCommMessage.created_time}
        attachments={item.didCommMessage.attachments}
      />
    );
  };

  return (
    <FlashList
      ListFooterComponent={ChatHeaderComponent}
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
