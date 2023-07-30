import React from 'react';
import { StyleSheet, Platform, KeyboardAvoidingView } from 'react-native';
import useKeyboardVerticalOffset from '~hooks/useKeyboardVerticalOffset';
import SendMessageFooter from '~components/SendMessageFooter';
import MessagesList from '~components/MessagesList';
import { colors } from '~constants/colors';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import PROFILE from '~mocks';

const ChatView = () => {
  useChangeAndroidNavBarColor();
  const keyboardVerticalOffset = useKeyboardVerticalOffset();

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={keyboardVerticalOffset}>
      <MessagesList data={PROFILE.chats} />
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

export default ChatView;
