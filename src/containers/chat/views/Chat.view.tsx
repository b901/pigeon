import React, { useEffect, useState } from 'react';
import { StyleSheet, Platform, KeyboardAvoidingView } from 'react-native';
import SendMessageFooter from '~components/SendMessageFooter';
import MessagesList from '~components/MessagesList';
import { colors } from '~constants/colors';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { useWallet } from '~providers/WalletProvider';
import { REALM_SCHEMA_NAMES } from '~constants/keys';
import { useRoute } from '@react-navigation/native';
import useSocket from '~hooks/useSocket.ts';
import normalizeSize from '~utils/normalizeSize.ts';
import { sendMessage } from '~utils/cryptographyHelpers.ts';
import { useChatsAndGroups } from '~providers/ChatsAndGroupsProvider.tsx';

const ChatView = () => {
  useChangeAndroidNavBarColor();
  const { walletRead, walletWrite, walletReady } = useWallet();
  const { socket } = useSocket();
  const { params } = useRoute<any>();
  const { selectChatById } = useChatsAndGroups();
  const [server, setServer] = useState<any>(null);
  const [chatMember, setChatMember] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessageText, setNewMessageText] = useState('');
  const [currentPage, setCurrentPage] = useState(0);

  const pageSize = 20;

  const chatData = selectChatById(params?.chatId);

  const handleNextPage = () => {
    setCurrentPage(prevPage => prevPage + 1);
  };

  useEffect(() => {
    console.log('server', server);
    console.log('chatMember', chatMember);
    console.log('messages', messages);
    console.log('chatData', chatData);
  });

  useEffect(() => {
    if (walletReady) {
      const chatMessages = walletRead({
        schema: REALM_SCHEMA_NAMES.MESSAGE,
        filtered: `_id == "${params?.chatId}"`,
        currentPage,
        pageSize,
      });

      setMessages(chatMessages);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, params?.chatId, walletReady]);

  useEffect(() => {
    if (walletReady) {
      const mediator = walletRead({
        schema: REALM_SCHEMA_NAMES.CONTACT,
        filtered: 'isServer == true',
      })[0];

      const member = walletRead({
        schema: REALM_SCHEMA_NAMES.CONTACT,
        filtered: `_id == "${chatData?.members[0]}"`,
      })[0];

      setChatMember(member);
      setServer(mediator);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [walletReady, chatData]);

  const handleSendMessage = async () => {
    const myDid = chatMember.myDid;
    const theirDid = chatMember.theirDid;

    const testText = 'Hi, I am a test';

    await sendMessage(
      walletRead,
      walletWrite,
      socket,
      myDid,
      theirDid,
      params?.chatId,
      testText,
    );

    setNewMessageText('');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.select({ ios: 'padding', android: 'height' })}
      keyboardVerticalOffset={normalizeSize(150)}>
      <MessagesList data={chatData} onRefresh={handleNextPage} />
      <SendMessageFooter
        setChatText={setNewMessageText}
        chatText={newMessageText}
        handleSendMessage={handleSendMessage}
      />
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
