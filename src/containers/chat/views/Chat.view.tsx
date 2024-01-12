import React, { useEffect, useState } from 'react';
import { StyleSheet, Platform, KeyboardAvoidingView } from 'react-native';
import useKeyboardVerticalOffset from '~hooks/useKeyboardVerticalOffset';
import SendMessageFooter from '~components/SendMessageFooter';
import MessagesList from '~components/MessagesList';
import { colors } from '~constants/colors';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { useWallet } from '~providers/WalletProvider';
import { REALM_SCHEMA_NAMES } from '~constants/keys';
import { useRoute } from '@react-navigation/native';

const ChatView = () => {
  useChangeAndroidNavBarColor();
  const keyboardVerticalOffset = useKeyboardVerticalOffset();
  const { walletRead, walletReady } = useWallet();
  const { params } = useRoute<any>();
  const [chatData, setChatData] = useState<any>(null);
  const [chatText, setChatText] = useState('');

  useEffect(() => {
    if (walletReady) {
      const getChatData = async () => {
        const chatDataInWallet = await walletRead({
          schema: REALM_SCHEMA_NAMES.CHAT,
          filtered: `_id == "${params?.chatId}"`,
        })[0];

        const chatMembers = await walletRead({
          schema: REALM_SCHEMA_NAMES.CONTACT,
          filtered: `_id == "${chatDataInWallet?.members[0]}"`,
        });

        const transformedChatData = {
          ...chatDataInWallet,
          members: chatMembers,
        };

        setChatData(transformedChatData);
      };

      getChatData().catch(e => {
        console.log(e);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [walletReady]);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={keyboardVerticalOffset}>
      <MessagesList data={chatData} />
      <SendMessageFooter setChatText={setChatText} chatText={chatText} />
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
