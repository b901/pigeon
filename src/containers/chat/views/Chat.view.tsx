import React, { useEffect, useState } from 'react';
import { Socket } from 'socket.io-client';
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
import { generateNewUUID, packMessage } from '~utils/cryptographyHelpers.ts';

const constructMessageForSending = async (
  message: any,
  myDid: string,
  theirDid: string,
  keyPair: any,
) => {
  return await packMessage(message, myDid, theirDid, keyPair);
};

const constructMessageForWallet = (message: any) => {
  const baseMessage = {
    _id: generateNewUUID(),
    myDid: message.myDid,
    theirDid: message.theirDid,
    status: 'pending',
    isPinned: false,
  };

  if (message.text && !message.image) {
    return {
      ...baseMessage,
      text: message.text,
    };
  } else if (!message.text && message.image) {
    return {
      ...baseMessage,
      image: message.image,
    };
  } else if (message.text && message.image) {
    return {
      ...baseMessage,
      text: message.text,
      image: message.image,
    };
  }
};

const sendMessage = (
  walletWrite: (schema: string, data: any) => any,
  walletRead: (schema: string, filtered: string, sorted: any) => any,
  socket: Socket,
  text: string,
  image?: string,
) => {
  const newMessageForWallet = {
    text,
    image,
  };

  const messageForWallet = constructMessageForWallet(newMessageForWallet);

  walletWrite(REALM_SCHEMA_NAMES.MESSAGE, messageForWallet);

  // const messageForClient = await constructMessageForSending(messageForWallet);
  // const messageForServer = await constructMessageForSending(messageForClient);
};

const ChatView = () => {
  useChangeAndroidNavBarColor();
  const { walletRead, walletReady } = useWallet();
  const { socket } = useSocket();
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
      keyboardVerticalOffset={normalizeSize(150)}>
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
