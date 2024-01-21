import React, { useEffect, useState } from 'react';
import { Socket } from 'socket.io-client';
import { StyleSheet, Platform, KeyboardAvoidingView } from 'react-native';
import SendMessageFooter from '~components/SendMessageFooter';
import MessagesList from '~components/MessagesList';
import { colors } from '~constants/colors';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { useWallet } from '~providers/WalletProvider';
import { REALM_SCHEMA_NAMES, SOCKET_MESSAGE_TYPES } from '~constants/keys';
import { useRoute } from '@react-navigation/native';
import useSocket from '~hooks/useSocket.ts';
import normalizeSize from '~utils/normalizeSize.ts';
import {
  decodeBase64StringToUInt8Array,
  generateNewUUID,
  packMessage,
} from '~utils/cryptographyHelpers.ts';

const sendMessage = async (
  walletWrite: (schema: string, data: any) => any,
  socket: Socket,
  myDid: string,
  theirDid: string,
  serverDid: string,
  keyPair: any,
  serverKeyPair: any,
  text: string,
  image?: string,
) => {
  const didCommMessage = {
    id: generateNewUUID(),
    typ: 'application/didcomm-plain+json',
    type: 'https://pigeonapp.org/protocol/didcomm/1.0/send-message',
    from: myDid,
    to: [theirDid],
    created_time: new Date().getTime(),
    body: { textMessage: text },
    attachments: image
      ? [
          {
            id: generateNewUUID(),
            description: 'Base64 encoded image',
            data: {
              base64: image,
            },
          },
        ]
      : [],
  };

  const messageForWallet = {
    _id: generateNewUUID(),
    didCommMessage,
    status: 'pending',
    isPinned: false,
  };

  // walletWrite(REALM_SCHEMA_NAMES.MESSAGE, messageForWallet);

  const packedMessage = await packMessage(
    didCommMessage,
    myDid,
    theirDid,
    serverDid,
    keyPair,
    serverKeyPair,
  );

  console.log('packedMessage', packedMessage);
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
          filtered: `_id == "${chatDataInWallet?.members[0]}" OR isServer == true`,
        });

        const transformedChatData = {
          ...chatDataInWallet,
          members: [chatMembers.find((member: any) => !member.isServer)],
          server: chatMembers.find((member: any) => member.isServer),
        };

        setChatData(transformedChatData);
      };

      getChatData().catch(e => {
        console.log(e);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [walletReady]);

  const handleSendMessage = async () => {
    const myDid = chatData.members[0].myDid;
    const theirDid = chatData.members[0].theirDid;
    const serverDid = chatData.server.myDid;
    const keyPair = {
      publicKey: decodeBase64StringToUInt8Array(
        chatData.members[0].theirPublicKey,
      ),
      privateKey: decodeBase64StringToUInt8Array(
        chatData.members[0].privateKey,
      ),
    };
    const serverKeyPair = {
      publicKey: decodeBase64StringToUInt8Array(chatData.server.theirPublicKey),
      privateKey: decodeBase64StringToUInt8Array(chatData.server.privateKey),
    };

    const testText = 'test message';

    await sendMessage(
      walletRead,
      socket,
      myDid,
      theirDid,
      serverDid,
      keyPair,
      serverKeyPair,
      testText,
    );

    setChatText('');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={normalizeSize(150)}>
      <MessagesList data={chatData} />
      <SendMessageFooter
        setChatText={setChatText}
        chatText={chatText}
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
