import React from 'react';
import { StyleSheet } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import ChatHeaderComponent from '~components/ChatHeaderComponent';
import MyBalloon from '~components/MyBalloon';
import TheirBalloon from '~components/TheirBalloon';
import normalizeSize from '~utils/normalizeSize';

const myDID = 'bogdanDID';

interface IMessage {
  messageId: string;
  messageType: string;
  senderDID: string;
  receiverDID: string;
  firstName: string;
  lastName: string;
  message: string;
  messageTime: string;
  read: number;
}

interface MessagesListProps {
  data: IMessage[];
}

const MessagesList: React.FC<MessagesListProps> = ({ data }) => {
  const renderBalloon = ({
    item,
    index,
  }: {
    item: IMessage;
    index: number;
  }) => {
    if (item.senderDID === myDID) {
      return (
        <MyBalloon
          key={index}
          message={item.message}
          messageTime={item.messageTime}
          read={item.read}
        />
      );
    }
    return (
      <TheirBalloon
        key={index}
        message={item.message}
        messageTime={item.messageTime}
        read={item.read}
      />
    );
  };

  return (
    <FlashList
      ListFooterComponent={ChatHeaderComponent}
      estimatedItemSize={normalizeSize(86)}
      inverted
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.contentContainer}
      data={data}
      renderItem={renderBalloon}
      keyExtractor={(item, index) => index.toString()}
    />
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    paddingHorizontal: normalizeSize(30),
  },
});

export default MessagesList;
