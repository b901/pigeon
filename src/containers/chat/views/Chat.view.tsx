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

const ChatView = () => {
  useChangeAndroidNavBarColor();
  const { walletRead, walletWrite, walletReady } = useWallet();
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

    console.log('chatData.members', chatData.members);

    const testText = 'Hi, I am a test';

    await sendMessage(
      walletRead,
      walletWrite,
      socket,
      myDid,
      theirDid,
      testText,
    );

    setChatText('');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.select({ ios: 'padding', android: 'height' })}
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
