import React from 'react';
import { StyleSheet, Platform, KeyboardAvoidingView } from 'react-native';
// import useKeyboardVerticalOffset from '~hooks/useKeyboardVerticalOffset';
import SendMessageFooter from '~components/SendMessageFooter';
import MessagesList from '~components/MessagesList';
import { colors } from '~constants/colors';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import normalizeSize from '~utils/normalizeSize';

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
    message: 'Peraaaa Peraaa?',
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

const GroupChatView = () => {
  useChangeAndroidNavBarColor();
  // const keyboardVerticalOffset = useKeyboardVerticalOffset();

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={normalizeSize(150)}
      >
      <MessagesList data={DATA} />
      <SendMessageFooter />
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: colors.white,
  },
});

export default GroupChatView;
