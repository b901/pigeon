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
import { REALM_SCHEMA_NAMES, SOCKET_MESSAGE_TYPES } from '~constants/keys';
import {
  useIsFocused,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import useSocket from '~hooks/useSocket';
import normalizeSize from '~utils/normalizeSize';
import { sendMessage, receiveMessage } from '~utils/cryptographyHelpers';
import { useChatsAndGroups } from '~providers/ChatsAndGroupsProvider';
import { GroupChatHeader } from '~containers/navigation/components/headers';
import { useRealm } from '@realm/react';

const GroupChatView = () => {
  useChangeAndroidNavBarColor();
  const realm = useRealm();
  const navigation = useNavigation();
  const { socket } = useSocket();
  const { params } = useRoute<any>();
  const {
    selectChatById,
    chatMessages,
    fetchPaginatedMessages,
    initializeChatMessages,
    isFetching,
    reset,
  } = useChatsAndGroups();
  const [chatMember, setChatMember] = useState<any>(null);
  const [newMessageText, setNewMessageText] = useState('');
  const isFocused = useIsFocused();

  const chatData = selectChatById(params?.chatId);

  const memoizedHeader = useCallback(
    () => (
      <GroupChatHeader
        avatar={chatMember?.avatar}
        title={chatMember?.displayName}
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
    if (isFocused) {
      reset();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFocused]);

  useEffect(() => {
    if (socket) {
      socket.on(
        SOCKET_MESSAGE_TYPES.CLIENT_TO_MEDIATOR,
        async (message: any) => {
          const decryptedMessage = await receiveMessage(
            message,
            realm,
            socket,
            params?.chatId,
          );
        },
      );

      return () => {
        socket.off(SOCKET_MESSAGE_TYPES.CLIENT_TO_MEDIATOR);
      };
    }
  }, [params?.chatId, realm, socket]);

  useEffect(() => {
    const messages = realm
      .objects(REALM_SCHEMA_NAMES.MESSAGE)
      .filtered(`chatId == "${params?.chatId}"`);

    const totalMessages = messages.length;
    const startIndex = Math.max(totalMessages - 20, 0); // Calculate start index for the last 20 messages
    const latestMessages = messages.slice(startIndex, totalMessages).reverse(); // Reverse the slice to maintain descending order

    initializeChatMessages([...latestMessages]); // These should now be from 23 to 4, in that order
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params?.chatId, realm]);

  useEffect(() => {
    const member = realm
      .objects(REALM_SCHEMA_NAMES.CONTACT)
      .filtered(`_id == "${chatData?.members[0]}"`)[0];

    setChatMember(member);
  }, [chatData, realm]);

  const handleSendMessage = async () => {
    const myDid = chatMember.myDid;
    const theirDid = chatMember.theirDid;

    await sendMessage(
      realm,
      socket,
      myDid,
      theirDid,
      params?.chatId,
      newMessageText,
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
        onEndReached={() => fetchPaginatedMessages(params?.chatId)}
        isFetching={isFetching}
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

export default GroupChatView;
