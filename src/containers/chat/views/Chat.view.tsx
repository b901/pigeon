import React, {
  useEffect,
  useLayoutEffect,
  useState,
  useCallback,
  useMemo,
} from 'react';
import {
  StyleSheet,
  Platform,
  KeyboardAvoidingView,
  Linking,
  View,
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
import { Image, Video, Audio } from 'react-native-compressor';
import AudioRecorderPlayer from 'react-native-audio-recorder-player';
import IconButton from '~components/IconButton.tsx';
import {
  HeaderReply,
  HeaderCopy,
  HeaderForward,
  HeaderEdit,
  HeaderPin,
  HeaderDelete,
  Close,
} from '~assets/icons';
import { usePushNotifications } from '~providers/PushNotificationsProvider';

type OptionsHeaderProps = {
  chatMember: {
    avatar: string;
    displayName: string;
  } | null;
  handleReplyToMessage: () => void;
  handleCopyMessageContent: () => void;
  handleForwardMessage: () => void;
  handleEditMessage: () => void;
  handlePinMessage: () => void;
  handleDeleteMessage: () => void;
  handleCloseOptions: () => void;
  canBePinned: boolean;
  canBeEdited: boolean;
  canBeCopied: boolean;
  canBeRepliedTo: boolean;
  shouldShowOptions: boolean;
};

const OptionsHeader = ({
  chatMember,
  handleReplyToMessage,
  handleCopyMessageContent,
  handleForwardMessage,
  handleEditMessage,
  handlePinMessage,
  handleDeleteMessage,
  handleCloseOptions,
  canBeRepliedTo,
  canBePinned,
  canBeEdited,
  canBeCopied,
  shouldShowOptions,
}: OptionsHeaderProps) => {
  return (
    <>
      <ChatHeader avatar={chatMember?.avatar} title={chatMember?.displayName} />
      {shouldShowOptions && (
        <View style={styles.optionsContainer}>
          <View style={styles.optionsActionButtonsContainer}>
            {canBeRepliedTo && (
              <IconButton
                style={styles.optionsButton}
                icon={HeaderReply}
                onPress={handleReplyToMessage}
              />
            )}
            {canBeCopied && (
              <IconButton
                style={styles.optionsButton}
                icon={HeaderCopy}
                onPress={handleCopyMessageContent}
              />
            )}
            <IconButton
              style={styles.optionsButton}
              icon={HeaderForward}
              onPress={handleForwardMessage}
            />
            {canBeEdited && (
              <IconButton
                style={styles.optionsButton}
                icon={HeaderEdit}
                onPress={handleEditMessage}
              />
            )}
            {canBePinned && (
              <IconButton
                style={styles.optionsButton}
                icon={HeaderPin}
                onPress={handlePinMessage}
              />
            )}
            <IconButton
              style={styles.optionsButton}
              icon={HeaderDelete}
              onPress={handleDeleteMessage}
            />
          </View>
          <IconButton icon={Close} onPress={handleCloseOptions} />
        </View>
      )}
    </>
  );
};

const audioRecorderPlayer = new AudioRecorderPlayer();
audioRecorderPlayer.setSubscriptionDuration(0.01);

const ChatView = () => {
  useChangeAndroidNavBarColor();
  const realm = useRealm();
  const navigation = useNavigation();
  const { pushNotificationsToken } = usePushNotifications();
  const { params } = useRoute<any>();
  const {
    selectChatById,
    chatMessages,
    fetchPaginatedMessages,
    initializeChatMessages,
    isFetching,
    reset,
  } = useChatsAndGroups();
  const [attachmentAddingLoading, setAttachmentAddingLoading] = useState(false);
  const [messageSendingLoading, setMessageSendingLoading] = useState(false);
  const [audioRecordingTime, setAudioRecordingTime] = useState(0);
  const [attachments, setAttachments] = React.useState<any>([]);
  const [chatMember, setChatMember] = useState<any>(null);
  const [newMessageText, setNewMessageText] = useState('');
  const [selectedMessages, setSelectedMessages] = useState<Array<any>>([]);
  const isFocused = useIsFocused();

  const chatData = selectChatById(params?.chatId);

  useEffect(() => {
    const member = realm
      .objects(REALM_SCHEMA_NAMES.CONTACT)
      .filtered(`_id == "${chatData?.members[0]}"`)[0];

    setChatMember(member);
  }, [chatData, realm]);

  const socketConnectionQuery = useMemo(() => {
    return {
      query: {
        theirDid: chatMember?.theirDid,
        myDid: chatMember?.myDid,
        pushNotificationsToken,
      },
    };
  }, [chatMember?.theirDid, chatMember?.myDid, pushNotificationsToken]);

  const { on, isConnected, socketSendMessage } = useSocket(
    socketConnectionQuery,
  );

  const removeAttachment = (id: string) => {
    const newAttachments = attachments.filter(
      (attachment: any) => attachment.id !== id,
    );

    setAttachments(newAttachments);
  };

  const handleFetchPaginatedMessages = () => {
    fetchPaginatedMessages(params?.chatId);
  };

  const selectMessages = useCallback((newMessage: any) => {
    setSelectedMessages(prevMessages => {
      const index = prevMessages.findIndex(msg => msg._id === newMessage._id);
      if (index > -1) {
        return prevMessages.filter(msg => msg._id !== newMessage._id);
      } else {
        return [...prevMessages, newMessage];
      }
    });
  }, []);

  const handleImage = async (imagePickerResponse: any) => {
    if (imagePickerResponse.didCancel) {
      return;
    }

    if (imagePickerResponse.errorCode) {
      console.log('Error uploading image', imagePickerResponse.errorMessage);
      return;
    }

    const imageMetadata = JSON.stringify({
      fileSize: imagePickerResponse.assets?.[0].fileSize,
      fileName: imagePickerResponse.assets?.[0].fileName,
      type: imagePickerResponse.assets?.[0].type,
      height: imagePickerResponse.assets?.[0].height,
      width: imagePickerResponse.assets?.[0].width,
    });

    const imageUri = imagePickerResponse.assets?.[0].uri;

    try {
      if (imageUri) {
        setAttachmentAddingLoading(true);
        const compressedImage = await Image.compress(imageUri, {
          returnableOutputType: 'base64',
        });

        const imageAttachment = {
          id: generateNewUUID(),
          description: imageMetadata,
          data: {
            base64: `data:${imagePickerResponse.assets?.[0].type};base64,${compressedImage}`,
          },
        };

        setAttachments([...attachments, imageAttachment]);
      }
    } catch (compressionError) {
      console.error('Error compressing image', compressionError);
    } finally {
      setAttachmentAddingLoading(false);
    }
  };

  const handleOpenCamera = async () => {
    try {
      const imagePickerResponse = await launchCamera({
        mediaType: 'photo',
        includeBase64: true,
      });

      await handleImage(imagePickerResponse);
    } catch (error) {
      console.error('Error launching camera', error);
    }
  };

  const handleOpenImagePicker = async () => {
    try {
      const imagePickerResponse = await launchImageLibrary({
        mediaType: 'photo',
      });

      await handleImage(imagePickerResponse);
    } catch (error) {
      console.error('Error picking image', error);
    }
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
        socketSendMessage,
        chatMember.myDid,
        chatMember.theirDid,
        params?.chatId,
        contactTextMessage,
        attachments,
      );
    }
  };

  const handleOpenDocumentPicker = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      type: '*/*', // TODO: Add support for specific file types.
    });

    if (result.canceled) {
      return;
    }

    try {
      const fileUri = result.assets[0].uri;
      const fileMimeType = result.assets[0].mimeType;

      setAttachmentAddingLoading(true);
      let compressedVideoOrImageOrAudioUri = null;
      if (fileMimeType?.includes('video')) {
        compressedVideoOrImageOrAudioUri = await Video.compress(fileUri);
      } else if (fileMimeType?.includes('image')) {
        // TODO: Since this picker can also open images, we need the same handler as the image picker.
        compressedVideoOrImageOrAudioUri = await Image.compress(fileUri);
      } else if (fileMimeType?.includes('audio')) {
        compressedVideoOrImageOrAudioUri = await Audio.compress(fileUri);
      }

      const fileBase64 = await FileSystem.readAsStringAsync(
        compressedVideoOrImageOrAudioUri || fileUri,
        {
          encoding: FileSystem.EncodingType.Base64,
        },
      );

      const fileMetadata = JSON.stringify({
        fileSize: result.assets[0].size,
        fileName: result.assets[0].name,
        type: result.assets[0].mimeType,
      });

      const fileAttachment = {
        id: generateNewUUID(),
        description: fileMetadata,
        data: {
          base64: `data:${result.assets[0].mimeType};base64,${fileBase64}`,
        },
      };

      setAttachments([...attachments, fileAttachment]);
    } catch (e) {
      console.error('Error reading file:', e);
    } finally {
      setAttachmentAddingLoading(false);
    }
  };

  const handleSendMessage = async () => {
    setMessageSendingLoading(true);

    await sendMessage(
      realm,
      socketSendMessage,
      chatMember.myDid,
      chatMember.theirDid,
      params?.chatId,
      newMessageText,
      attachments,
    );

    setNewMessageText('');
    setAttachments([]);
    setMessageSendingLoading(false);
  };

  useEffect(() => {
    audioRecorderPlayer.addRecordBackListener(e => {
      setAudioRecordingTime(e.currentPosition);
    });

    return () => {
      audioRecorderPlayer.removeRecordBackListener();
    };
  }, []);

  const handleStartAudioRecording = async () => {
    try {
      await audioRecorderPlayer.startRecorder();
    } catch (error) {
      console.error('Error starting audio recording', error);
    }
  };

  const handleCancelAudioRecording = async () => {
    try {
      await audioRecorderPlayer.stopRecorder();
      setAudioRecordingTime(0);
    } catch (error) {
      console.error('Error stopping audio recording', error);
    }
  };

  const handleStopAudioRecording = async () => {
    try {
      const audioRecordingUri = await audioRecorderPlayer.stopRecorder();
      const recordingDuration = audioRecordingTime;
      setAudioRecordingTime(0);

      const audioRecordingBase64 = await FileSystem.readAsStringAsync(
        audioRecordingUri,
        {
          encoding: FileSystem.EncodingType.Base64,
        },
      );

      const type = Platform.OS === 'android' ? 'audio/mp4' : 'audio/m4a';

      const audioRecordingMetadata = JSON.stringify({
        type,
        subType: 'audioRecording',
        recordingDuration,
      });

      const audioRecordingAttachment = [
        {
          id: generateNewUUID(),
          description: audioRecordingMetadata,
          data: {
            base64: `data:${type};base64,${audioRecordingBase64}`,
          },
        },
      ];

      await sendMessage(
        realm,
        socketSendMessage,
        chatMember.myDid,
        chatMember.theirDid,
        params?.chatId,
        newMessageText,
        audioRecordingAttachment,
      );
    } catch (error) {
      console.error('Error stopping audio recording', error);
    }
  };

  const handleReplyToMessage = () => {};

  const handleCopyMessageContent = () => {};

  const handleForwardMessage = () => {};

  const handleEditMessage = () => {};

  const handlePinMessage = () => {};

  const handleDeleteMessage = () => {};

  const handleCloseOptions = () => {};

  const memoizedHeader = useCallback(() => {
    return (
      <OptionsHeader
        chatMember={chatMember}
        handleReplyToMessage={handleReplyToMessage}
        handleCopyMessageContent={handleCopyMessageContent}
        handleForwardMessage={handleForwardMessage}
        handleEditMessage={handleEditMessage}
        handlePinMessage={handlePinMessage}
        handleDeleteMessage={handleDeleteMessage}
        handleCloseOptions={handleCloseOptions}
        canBeCopied={selectedMessages.length === 1}
        canBeRepliedTo={selectedMessages.length === 1}
        canBeEdited={
          selectedMessages.length === 1 && selectedMessages[0].canBeEdited
        }
        canBePinned={selectedMessages.length === 1}
        shouldShowOptions={selectedMessages.length > 0}
      />
    );
  }, [chatMember, selectedMessages]);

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

  // TODO: On this screen, when we mount, we need to update the websocket server with the following object:
  //       _id(theirDid): {
  //         myDid,
  //         mySocketRef,
  //         myPushNotificationToken,
  //       }
  //       Websocket server will store this information and use it to re-route messages to the user.
  //       This will also allow both users to know when the other user is online or offline, by checking the presence of the other user's websocket ref.

  useEffect(() => {
    if (isConnected) {
      on(SOCKET_MESSAGE_TYPES.RECEIVE_MESSAGE, async (message: any) => {
        console.log(message.attachments[0].data);
        const decryptedMessage = await receiveMessage(
          message.attachments[0],
          realm,
          socketSendMessage,
          params?.chatId,
        );
      });
    }
  }, [params?.chatId, realm, isConnected, on, socketSendMessage]);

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

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.select({ ios: 'padding', android: 'height' })}
      keyboardVerticalOffset={normalizeSize(
        selectedMessages.length > 0 ? 190 : 140,
      )}>
      <MessagesList
        messages={chatMessages}
        chatMember={chatMember}
        onEndReached={handleFetchPaginatedMessages}
        isFetching={isFetching}
        audioRecorderPlayer={audioRecorderPlayer}
        selectMessages={selectMessages}
        selectedMessages={selectedMessages}
        selectedMessagesLength={selectedMessages.length}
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
        handleStartAudioRecording={handleStartAudioRecording}
        handleStopAudioRecording={handleStopAudioRecording}
        attachmentAddingLoading={attachmentAddingLoading}
        messageSendingLoading={messageSendingLoading}
        isAudioRecordingInProgress={audioRecordingTime > 0}
        audioRecordingTime={audioRecordingTime}
        audioRecorderPlayer={audioRecorderPlayer}
        handleCancelAudioRecording={handleCancelAudioRecording}
      />
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: colors.white,
  },
  optionsContainer: {
    height: normalizeSize(50),
    width: '100%',
    backgroundColor: colors.gray,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: normalizeSize(24),
  },
  optionsActionButtonsContainer: {
    height: '100%',
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionsButton: {
    marginRight: normalizeSize(20),
  },
});

export default ChatView;
