import React from 'react';
import { StyleSheet, Platform, View, KeyboardAvoidingView } from 'react-native';
import useKeyboardVerticalOffset from '~hooks/useKeyboardVerticalOffset';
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
  const keyboardVerticalOffset = useKeyboardVerticalOffset();

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={keyboardVerticalOffset}>
      <View style={[styles.container]}>
        <LinearGradient
          pointerEvents={'none'}
          colors={['rgba(255, 255, 255, 0)', colors.white]}
          start={{ x: 0, y: 1 }}
          end={{ x: 0, y: 0 }}
          style={styles.gradientTop}
        />
        <View style={styles.messagesListContainer}>
          <MessagesList data={DATA} />
        </View>
        <LinearGradient
          pointerEvents={'none'}
          colors={['rgba(255, 255, 255, 0)', colors.white]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={styles.gradientBottom}
        />
      </View>
      <SendMessageFooter />
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: colors.white,
  },
  messagesListContainer: {
    flexGrow: 1,
  },
  gradientBottom: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '7%',
  },
  gradientTop: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: '7%',
    zIndex: 1,
  },
});

export default GroupChatView;
