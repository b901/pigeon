import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useState,
} from 'react';
import { StyleSheet, Platform, KeyboardAvoidingView } from 'react-native';
import SendMessageFooter from '~components/SendMessageFooter';
import MessagesList from '~components/MessagesList';
import { colors } from '~constants/colors';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { useWallet } from '~providers/WalletProvider';
import { REALM_SCHEMA_NAMES } from '~constants/keys';
import { useNavigation, useRoute } from '@react-navigation/native';
import useSocket from '~hooks/useSocket.ts';
import normalizeSize from '~utils/normalizeSize.ts';
import { sendMessage } from '~utils/cryptographyHelpers.ts';
import { useChatsAndGroups } from '~providers/ChatsAndGroupsProvider.tsx';
import { ChatHeader } from '~containers/navigation/components/headers.tsx';

const ChatView = () => {
  useChangeAndroidNavBarColor();
  const navigation = useNavigation();
  const { walletRead, walletWrite, walletReady } = useWallet();
  const { socket } = useSocket();
  const { params } = useRoute<any>();
  const { selectChatById, chatMessages, fetchPaginatedMessages } =
    useChatsAndGroups();
  const [server, setServer] = useState<any>(null);
  const [chatMember, setChatMember] = useState<any>(null);
  const [newMessageText, setNewMessageText] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const chatData = selectChatById(params?.chatId);

  const handleNextPage = () => {
    setCurrentPage(prevPage => prevPage + 1);
  };

  const handleFetchPaginatedMessages = () => {
    fetchPaginatedMessages(params?.chatId, currentPage);
    handleNextPage();
  };

  const memoizedHeader = useCallback(
    () => (
      <ChatHeader
        avatar={chatMember?.avatar}
        title={`${chatMember?.displayName}`}
      />
    ),
    [chatMember],
  );

  useLayoutEffect(() => {
    navigation.setOptions({
      header: memoizedHeader,
    });
  }, [memoizedHeader, navigation]);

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
      <MessagesList
        messages={chatMessages}
        chatMember={chatMember}
        onEndReached={handleFetchPaginatedMessages}
      />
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
