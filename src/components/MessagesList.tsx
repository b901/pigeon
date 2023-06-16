import React from 'react';
import { StyleSheet, Platform, Pressable } from 'react-native';
import { FlashList } from '@shopify/flash-list';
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
  keyboardOpened: boolean;
  onScroll: (event: any) => void;
  messageListRef: any;
}

const MessagesList: React.FC<MessagesListProps> = ({
  data,
  keyboardOpened,
  onScroll,
  messageListRef,
}) => {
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
      ref={messageListRef}
      onScroll={onScroll}
      disableAutoLayout={true}
      estimatedItemSize={100}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles(keyboardOpened).contentContainer}
      data={data}
      renderItem={renderBalloon}
      keyExtractor={(item, index) => index.toString()}
    />
  );
};

const styles = (keyboardOpened: boolean) =>
  StyleSheet.create({
    contentContainer: {
      paddingHorizontal: normalizeSize(30),
      // paddingTop: keyboardOpened && normalizeSize(130),
      // paddingBottom: keyboardOpened ? normalizeSize(460) : normalizeSize(430),
    },
  });

export default MessagesList;
