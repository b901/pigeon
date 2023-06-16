import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, Platform, View, useWindowDimensions } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import SendMessageFooter from '~components/SendMessageFooter';
import MessagesList from '~components/MessagesList';
import { colors } from '~constants/colors';

const DATA = [
  {
    messageId: 'messageId1',
    messageType: 'text',
    senderDID: 'johnDID',
    receiverDID: 'bogdanDID',
    firstName: 'John',
    lastName: 'Doe',
    message: 'Hello',
    messageTime: '12:00 PM',
    read: 0,
  },
  {
    messageId: 'messageId2',
    messageType: 'text',
    senderDID: 'johnDID',
    receiverDID: 'bogdanDID',
    firstName: 'John',
    lastName: 'Doe',
    message: "What's up?",
    messageTime: '12:01 PM',
    read: 0,
  },
  {
    messageId: 'messageId31',
    messageType: 'text',
    senderDID: 'bogdanDID',
    receiverDID: 'johnDID',
    firstName: 'Bogdan',
    lastName: 'Boksan',
    message: 'Not much, you? Not much, you? Not much, you? Not much, you?',
    messageTime: '12:02 PM',
    read: 0,
  },
  {
    messageId: 'messageId3',
    messageType: 'text',
    senderDID: 'bogdanDID',
    receiverDID: 'johnDID',
    firstName: 'Bogdan',
    lastName: 'Boksan',
    message: 'Not much, you? Not much, you? Not much, you? Not much, you?',
    messageTime: '12:02 PM',
    read: 0,
  },
  {
    messageId: 'messageId4',
    messageType: 'text',
    senderDID: 'bogdanDID',
    receiverDID: 'johnDID',
    firstName: 'Bogdan',
    lastName: 'Boksan',
    message: 'Not much, you? Not much, you? Not much, you? Not much, you?',
    messageTime: '12:02 PM',
    read: 0,
  },
  {
    messageId: 'messageId5',
    messageType: 'text',
    senderDID: 'bogdanDID',
    receiverDID: 'johnDID',
    firstName: 'Bogdan',
    lastName: 'Boksan',
    message: 'Not much, you? Not much, you? Not much, you? Not much, you?',
    messageTime: '12:02 PM',
    read: 0,
  },
  {
    messageId: 'messageId6',
    messageType: 'text',
    senderDID: 'bogdanDID',
    receiverDID: 'johnDID',
    firstName: 'Bogdan',
    lastName: 'Boksan',
    message: 'Pera?',
    messageTime: '12:02 PM',
    read: 0,
  },
  {
    messageId: 'messageId7',
    messageType: 'text',
    senderDID: 'bogdanDID',
    receiverDID: 'johnDID',
    firstName: 'Bogdan',
    lastName: 'Boksan',
    message: 'Not much, you? Not much, you? Not much, you? Not much, you?',
    messageTime: '12:02 PM',
    read: 0,
  },
  {
    messageId: 'messageId8',
    messageType: 'text',
    senderDID: 'bogdanDID',
    receiverDID: 'johnDID',
    firstName: 'Bogdan',
    lastName: 'Boksan',
    message: 'Not much, you? Not much, you? Not much, you? Not much, you?',
    messageTime: '12:02 PM',
    read: 0,
  },
  {
    messageId: 'messageId9',
    messageType: 'text',
    senderDID: 'bogdanDID',
    receiverDID: 'johnDID',
    firstName: 'Bogdan',
    lastName: 'Boksan',
    message: 'Not much, you? Not much, you? Not much, you? Not much, you?',
    messageTime: '12:02 PM',
    read: 0,
  },
  {
    messageId: 'messageId10',
    messageType: 'text',
    senderDID: 'bogdanDID',
    receiverDID: 'johnDID',
    firstName: 'Bogdan',
    lastName: 'Boksan',
    message: 'Pera?',
    messageTime: '12:02 PM',
    read: 0,
  },
  {
    messageId: 'messageId101',
    messageType: 'text',
    senderDID: 'bogdanDID',
    receiverDID: 'johnDID',
    firstName: 'Bogdan',
    lastName: 'Boksan',
    message: 'Peraaaa Peraaaa?',
    messageTime: '12:02 PM',
    read: 0,
  },
  {
    messageId: 'messageId102',
    messageType: 'text',
    senderDID: 'bogdanDID',
    receiverDID: 'johnDID',
    firstName: 'Bogdan',
    lastName: 'Boksan',
    message: 'Pera?',
    messageTime: '12:02 PM',
    read: 0,
  },
];

const ChatView = () => {
  const messageListRef = useRef(null);
  const dimensions = useWindowDimensions();
  const [keyboardOpened, setKeyboardOpened] = useState(false);
  const [scrollOffset, setScrollOffset] = useState(0);

  const handleInputPressed = (pressed: boolean) => {
    setKeyboardOpened(pressed);
  };

  const onScroll = (event: any) => {
    setScrollOffset(event.nativeEvent.contentOffset.y);
  };

  useEffect(() => {
    if (keyboardOpened) {
      messageListRef?.current?.scrollToOffset({
        animated: false,
        offset: scrollOffset + 330,
      });
    } else {
      messageListRef?.current?.scrollToOffset({
        animated: false,
        offset: scrollOffset - 330,
      });
    }
  }, [keyboardOpened]);

  return (
    <View style={[styles.container]}>
      <LinearGradient
        pointerEvents={'none'}
        colors={['rgba(255, 255, 255, 0)', colors.white]}
        start={{ x: 0, y: 1 }}
        end={{ x: 0, y: 0 }}
        style={styles.gradientTop}
      />
      <View
        style={{
          flex: 1,
        }}>
        <MessagesList
          messageListRef={messageListRef}
          data={DATA}
          keyboardOpened={keyboardOpened}
          onScroll={onScroll}
        />
      </View>
      <LinearGradient
        pointerEvents={'none'}
        colors={['rgba(255, 255, 255, 0)', colors.white]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.gradientBottom}
      />
      <SendMessageFooter
        keyboardOpened={keyboardOpened}
        onFocus={() => handleInputPressed(true)}
        onBlur={() => handleInputPressed(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    justifyContent: 'space-between',
  },
  gradientBottom: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: Platform.OS === 'ios' ? 100 : 80,
    height: '5%',
  },
  gradientTop: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: '5%',
    zIndex: 1,
  },
});

export default ChatView;
