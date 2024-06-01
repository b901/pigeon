import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useState,
} from 'react';
import {
  StyleSheet,
  Platform,
  KeyboardAvoidingView,
  Linking,
} from 'react-native';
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
import useSocket from '~hooks/useSocket.ts';
import normalizeSize from '~utils/normalizeSize.ts';
import {
  sendMessage,
  receiveMessage,
  generateNewUUID,
} from '~utils/cryptographyHelpers.ts';
import { useChatsAndGroups } from '~providers/ChatsAndGroupsProvider.tsx';
import { ChatHeader } from '~containers/navigation/components/headers.tsx';
import { useRealm } from '@realm/react';
import { launchImageLibrary, launchCamera } from 'react-native-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import { selectContact } from 'react-native-select-contact';

const ChatView = () => {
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
  const [contact, setContact] = useState<any>(null);
  const [attachments, setAttachments] = React.useState<any>([]);
  const [chatMember, setChatMember] = useState<any>(null);
  const [newMessageText, setNewMessageText] = useState('');
  const isFocused = useIsFocused();

  const chatData = selectChatById(params?.chatId);

  const removeAttachment = (id: string) => {
    const newAttachments = attachments.filter(
      (attachment: any) => attachment.id !== id,
    );

    setAttachments(newAttachments);
  };

  const handleFetchPaginatedMessages = () => {
    fetchPaginatedMessages(params?.chatId);
  };

  const handleOpenImagePicker = async () => {
    const result = await launchImageLibrary({
      mediaType: 'photo',
      includeBase64: true,
    });

    if (result.didCancel) {
      return;
    }

    if (result.errorCode) {
      console.log('Error uploading image', result.errorMessage);
      return;
    }

    // TODO: Add compression for images.
    // TODO: Add video support. Video needs to be well thought out. Since didcomm library only supports base64,
    //       video needs to be converted to base64 first. This can be very heavy on the app. We need to think of a
    //       solution for this. One idea is to build our own didcomm version of S3.

    const imageMetadata = JSON.stringify({
      fileSize: result.assets?.[0].fileSize,
      fileName: result.assets?.[0].fileName,
      type: result.assets?.[0].type,
      height: result.assets?.[0].height,
      width: result.assets?.[0].width,
    });

    const imageAttachment = {
      id: generateNewUUID(),
      description: imageMetadata,
      data: {
        base64: `data:${result.assets?.[0].type};base64,${result.assets?.[0].base64}`,
      },
    };

    setAttachments([...attachments, imageAttachment]);
  };

  const handleOpenGoogleMaps = () => {
    const googleMapsUrl = 'geo:';

    Linking.canOpenURL(googleMapsUrl)
      .then(supported => {
        if (supported) {
          Linking.openURL(googleMapsUrl).catch(err =>
            console.error('An error occurred', err),
          );
        }
      })
      .catch(err => console.error('An error occurred', err));
  };

  const handleOpenContacts = async () => {
    const selectedContact = await selectContact();

    const contactTextMessage = `${selectedContact?.name} \n ${selectedContact?.phones[0]?.number}`;

    if (selectedContact) {
      await sendMessage(
        realm,
        socket,
        chatMember.myDid,
        chatMember.theirDid,
        params?.chatId,
        contactTextMessage,
        attachments,
      );
    }
  };

  const handleOpenCamera = async () => {
    const result = await launchCamera({
      mediaType: 'photo',
      includeBase64: true,
    });

    if (result.didCancel) {
      return;
    }

    if (result.errorCode) {
      console.log('Error uploading image', result.errorMessage);
      return;
    }

    const imageMetadata = JSON.stringify({
      fileSize: result.assets?.[0].fileSize,
      fileName: result.assets?.[0].fileName,
      type: result.assets?.[0].type,
      height: result.assets?.[0].height,
      width: result.assets?.[0].width,
    });

    const imageAttachment = {
      id: generateNewUUID(),
      description: imageMetadata,
      data: {
        base64: `data:${result.assets?.[0].type};base64,${result.assets?.[0].base64}`,
      },
    };

    setAttachments([...attachments, imageAttachment]);
  };

  const handleOpenDocumentPicker = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      type: '*/*', // TODO: Add support for specific file types.
    });

    if (result.canceled) {
      return;
    }

    try {
      const base64 = await FileSystem.readAsStringAsync(result.assets[0].uri, {
        encoding: FileSystem.EncodingType.Base64,
      });

      const fileMetadata = JSON.stringify({
        fileSize: result.assets[0].size,
        fileName: result.assets[0].name,
        type: result.assets[0].mimeType,
      });

      const fileAttachment = {
        id: generateNewUUID(),
        description: fileMetadata,
        data: {
          base64: `data:${result.assets[0].mimeType};base64,${base64}`,
        },
      };

      setAttachments([...attachments, fileAttachment]);
    } catch (e) {
      console.error('Error reading file:', e);
    }
  };

  const memoizedHeader = useCallback(
    () => (
      <ChatHeader avatar={chatMember?.avatar} title={chatMember?.displayName} />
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
      socket.on(SOCKET_MESSAGE_TYPES.CHAT_MESSAGE, async (message: any) => {
        const decryptedMessage = await receiveMessage(
          message,
          realm,
          socket,
          params?.chatId,
        );
      });

      return () => {
        socket.off(SOCKET_MESSAGE_TYPES.CHAT_MESSAGE);
      };
    }
  }, [params?.chatId, realm, socket]);

  useEffect(() => {
    const messages = realm
      .objects(REALM_SCHEMA_NAMES.MESSAGE)
      .filtered(`chatId == "${params?.chatId}"`);

    const totalMessages = messages.length;
    const startIndex = Math.max(totalMessages - 20, 0);
    const latestMessages = messages.slice(startIndex, totalMessages).reverse();

    initializeChatMessages([...latestMessages]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params?.chatId, realm]);

  useEffect(() => {
    const member = realm
      .objects(REALM_SCHEMA_NAMES.CONTACT)
      .filtered(`_id == "${chatData?.members[0]}"`)[0];

    setChatMember(member);
  }, [chatData, realm]);

  const handleSendMessage = async () => {
    await sendMessage(
      realm,
      socket,
      chatMember.myDid,
      chatMember.theirDid,
      params?.chatId,
      newMessageText,
      attachments,
    );

    setNewMessageText('');
    setAttachments([]);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.select({ ios: 'padding', android: 'height' })}
      keyboardVerticalOffset={normalizeSize(140)}>
      <MessagesList
        messages={chatMessages}
        chatMember={chatMember}
        onEndReached={handleFetchPaginatedMessages}
        isFetching={isFetching}
      />
      <SendMessageFooter
        setChatText={setNewMessageText}
        chatText={newMessageText}
        attachments={attachments}
        handleSendMessage={handleSendMessage}
        handleOpenImagePicker={handleOpenImagePicker}
        handleOpenCamera={handleOpenCamera}
        handleRemoveAttachment={removeAttachment}
        handleOpenDocumentPicker={handleOpenDocumentPicker}
        handleOpenContacts={handleOpenContacts}
        handleOpenGoogleMaps={handleOpenGoogleMaps}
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
