import React, { useState, useCallback, useEffect } from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  Platform,
  Pressable,
  Linking,
} from 'react-native';
import IconButton from '~components/IconButton';
import RoundButton from '~components/RoundButton';
import {
  BluePaperClip,
  PaperClip,
  PaperPlane,
  Microphone,
} from '~assets/icons';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { fontSizes } from '~constants/fonts';
import AttachmentSelector from '~components/AttachmentSelector';
import AttachmentsList from '~components/AttachmentsList';
import CustomText from '~components/CustomText';
import Spacer from '~components/Spacer';
import { launchImageLibrary, launchCamera } from 'react-native-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import { selectContact } from 'react-native-select-contact';
import { Image, Video, Audio } from 'react-native-compressor';
import AudioRecorderPlayer, {
  AVEncodingOption,
} from 'react-native-audio-recorder-player';
import { useSocket } from '~providers/SocketProvider';
import { sendMessage, generateNewUUID } from '~utils/cryptographyHelpers';
import { useRealm } from '@realm/react';
import ReplyBox from './ReplyBox';

interface ISendMessageFooterProps {
  audioRecorderPlayer: AudioRecorderPlayer;
  chatId: string;
  chatMember: any;
  repliedToMessage: {
    repliedToMessageId: string;
    textMessage: string;
    chatMember: string;
  } | null;
  setRepliedToMessage: (
    message: {
      repliedToMessageId: string;
      textMessage: string;
      chatMember: string;
    } | null,
  ) => void;
}

const SendMessageFooter: React.FC<ISendMessageFooterProps> = ({
  audioRecorderPlayer,
  chatId,
  chatMember,
  repliedToMessage,
  setRepliedToMessage,
}) => {
  const realm = useRealm();
  const [newMessageText, setNewMessageText] = useState('');
  const [attachmentAddingLoading, setAttachmentAddingLoading] = useState(false);
  const [messageSendingLoading, setMessageSendingLoading] = useState(false);
  const [audioRecordingTime, setAudioRecordingTime] = useState(0);
  const [attachments, setAttachments] = useState<any>([]);

  const isAudioRecordingInProgress = audioRecordingTime > 0;

  const { socketSendMessage } = useSocket();

  const [attachmentBoxVisible, setAttachmentBoxVisible] = React.useState(false);

  const toggleAttachmentBox = useCallback(() => {
    setAttachmentBoxVisible(!attachmentBoxVisible);
  }, [attachmentBoxVisible]);

  const attachmentsPresent = attachments?.length > 0 || attachmentAddingLoading;

  const shouldRenderTopBorder = attachmentBoxVisible || attachmentsPresent;

  const removeAttachment = useCallback(
    (id: string) => {
      const newAttachments = attachments.filter(
        (attachment: any) => attachment.id !== id,
      );

      setAttachments(newAttachments);
    },
    [attachments],
  );

  const handleImage = useCallback(
    async (imagePickerResponse: any) => {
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
    },
    [attachments],
  );

  const handleOpenCamera = useCallback(async () => {
    try {
      const imagePickerResponse = await launchCamera({
        mediaType: 'photo',
        includeBase64: true,
      });

      await handleImage(imagePickerResponse);
    } catch (error) {
      console.error('Error launching camera', error);
    }
  }, [handleImage]);

  const handleOpenImagePicker = useCallback(async () => {
    try {
      const imagePickerResponse = await launchImageLibrary({
        mediaType: 'photo',
      });

      await handleImage(imagePickerResponse);
    } catch (error) {
      console.error('Error picking image', error);
    }
  }, [handleImage]);

  const handleOpenGoogleMaps = useCallback(() => {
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
  }, []);

  const handleOpenContacts = useCallback(async () => {
    const selectedContact = await selectContact();

    const contactTextMessage = `${selectedContact?.name} \n ${selectedContact?.phones[0]?.number}`;

    if (selectedContact) {
      await sendMessage(
        realm,
        socketSendMessage,
        chatMember?.myDid,
        chatMember?.theirDid,
        chatId,
        contactTextMessage,
        attachments,
      );
    }
  }, [
    attachments,
    chatId,
    chatMember?.myDid,
    chatMember?.theirDid,
    realm,
    socketSendMessage,
  ]);

  const handleOpenDocumentPicker = useCallback(async () => {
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
  }, [attachments]);

  const handleSendMessage = useCallback(async () => {
    setMessageSendingLoading(true);

    await sendMessage(
      realm,
      socketSendMessage,
      chatMember?.myDid,
      chatMember?.theirDid,
      chatId,
      newMessageText,
      attachments,
      repliedToMessage,
    );

    setNewMessageText('');
    setRepliedToMessage(null);
    setAttachments([]);
    setMessageSendingLoading(false);
  }, [
    attachments,
    chatId,
    chatMember?.myDid,
    chatMember?.theirDid,
    newMessageText,
    realm,
    socketSendMessage,
    setRepliedToMessage,
    repliedToMessage,
  ]);

  useEffect(() => {
    audioRecorderPlayer.addRecordBackListener(e => {
      setAudioRecordingTime(e.currentPosition);
    });

    return () => {
      audioRecorderPlayer.removeRecordBackListener();
    };
  }, [audioRecorderPlayer]);

  const handleStartAudioRecording = useCallback(async () => {
    try {
      await audioRecorderPlayer.startRecorder(undefined, {
        AVFormatIDKeyIOS: AVEncodingOption.aac,
      });
    } catch (error) {
      console.error('Error starting audio recording', error);
    }
  }, [audioRecorderPlayer]);

  const handleCancelAudioRecording = useCallback(async () => {
    try {
      await audioRecorderPlayer.stopRecorder();
      setAudioRecordingTime(0);
    } catch (error) {
      console.error('Error stopping audio recording', error);
    }
  }, [audioRecorderPlayer]);

  const handleStopAudioRecording = useCallback(async () => {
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

      const type = 'audio/mp4';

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
        chatMember?.myDid,
        chatMember?.theirDid,
        chatId,
        newMessageText,
        audioRecordingAttachment,
        repliedToMessage,
      );
    } catch (error) {
      console.error('Error stopping audio recording', error);
    }
  }, [
    audioRecordingTime,
    newMessageText,
    chatMember,
    realm,
    socketSendMessage,
    audioRecorderPlayer,
    chatId,
    repliedToMessage,
  ]);

  const renderCorrectRoundButton = useCallback(() => {
    if (newMessageText || attachmentsPresent) {
      return (
        <RoundButton
          icon={PaperPlane}
          backgroundColor={colors.primaryBlue}
          onPress={handleSendMessage}
          customIconStyle={styles.paperPlaneIcon}
          disabled={attachmentAddingLoading || messageSendingLoading}
          loading={messageSendingLoading}
        />
      );
    } else {
      return (
        <RoundButton
          icon={Microphone}
          changedIcon={PaperPlane}
          customChangedIconStyle={styles.paperPlaneIcon}
          backgroundColor={colors.primaryBlue}
          onPress={
            isAudioRecordingInProgress
              ? handleStopAudioRecording
              : handleStartAudioRecording
          }
          disabled={messageSendingLoading}
          loading={messageSendingLoading}
          audioRecorderPlayer={audioRecorderPlayer}
          startAnimation={isAudioRecordingInProgress}
        />
      );
    }
  }, [
    newMessageText,
    attachmentsPresent,
    handleSendMessage,
    attachmentAddingLoading,
    messageSendingLoading,
    isAudioRecordingInProgress,
    handleStopAudioRecording,
    handleStartAudioRecording,
    audioRecorderPlayer,
  ]);

  const renderRecordingProgressOrTextInput = useCallback(() => {
    if (isAudioRecordingInProgress) {
      return (
        <View style={styles.audioRecordingContainer}>
          <View style={styles.recordingSliderDotContainer}>
            <View style={styles.recordingDot} />
            <Spacer distance={'h6.5'} />
            <CustomText
              color={colors.white}
              variant={'h4'}
              weight={'regular'}
              text={audioRecorderPlayer.mmss(
                Math.round(audioRecordingTime / 1000),
              )}
            />
          </View>
          <Pressable onPress={handleCancelAudioRecording} hitSlop={15}>
            <View style={styles.recordingSliderTextContainer}>
              <CustomText
                color={colors.darkBlueGray}
                variant={'h4'}
                weight={'regular'}
                text={'Cancel'}
                customStyle={styles.cancelButton}
              />
            </View>
          </Pressable>
        </View>
      );
    } else {
      return (
        <>
          <IconButton
            icon={attachmentBoxVisible ? BluePaperClip : PaperClip}
            onPress={toggleAttachmentBox}
            disabled={attachmentAddingLoading || messageSendingLoading}
          />
          <View style={styles.verticalSeparator} />
          <TextInput
            value={newMessageText}
            onChangeText={setNewMessageText}
            style={styles.textInput}
            placeholderTextColor={colors.darkBlueGray}
            placeholder={
              attachmentsPresent ? 'Add a caption...' : 'Type something...'
            }
            multiline
            scrollEnabled
          />
        </>
      );
    }
  }, [
    isAudioRecordingInProgress,
    audioRecordingTime,
    handleCancelAudioRecording,
    attachmentBoxVisible,
    toggleAttachmentBox,
    attachmentAddingLoading,
    messageSendingLoading,
    newMessageText,
    setNewMessageText,
    attachmentsPresent,
    audioRecorderPlayer,
  ]);

  const renderReplyBox = useCallback(() => {
    if (repliedToMessage) {
      return (
        <ReplyBox
          message={repliedToMessage?.textMessage}
          name={chatMember?.displayName}
          setRepliedToMessage={setRepliedToMessage}
        />
      );
    }
  }, [repliedToMessage, chatMember?.displayName, setRepliedToMessage]);

  return (
    <>
      {renderReplyBox()}
      {attachmentsPresent && (
        <AttachmentsList
          attachments={attachments}
          handleRemoveAttachment={removeAttachment}
          attachmentAddingLoading={attachmentAddingLoading}
          messageSendingLoading={messageSendingLoading}
        />
      )}
      {attachmentBoxVisible && (
        <AttachmentSelector
          handleOpenImagePicker={handleOpenImagePicker}
          handleOpenCamera={handleOpenCamera}
          handleOpenDocumentPicker={handleOpenDocumentPicker}
          handleOpenContacts={handleOpenContacts}
          handleOpenGoogleMaps={handleOpenGoogleMaps}
        />
      )}
      <View style={styles.container}>
        {shouldRenderTopBorder && <View style={styles.topBorder} />}
        {renderRecordingProgressOrTextInput()}
        {renderCorrectRoundButton()}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.darkestBlue,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: normalizeSize(30),
    minHeight: Platform.select({
      ios: normalizeSize(80),
      android: normalizeSize(60),
    }),
    maxHeight: Platform.select({
      ios: normalizeSize(110),
      android: normalizeSize(115),
    }),
    paddingBottom: Platform.select({
      ios: normalizeSize(10),
      android: normalizeSize(0),
    }),
  },
  verticalSeparator: {
    width: 1,
    height: normalizeSize(20),
    backgroundColor: colors.darkBlueGray,
    marginHorizontal: normalizeSize(17),
  },
  textInput: {
    flex: 1,
    fontFamily: 'Inter_400Regular',
    fontSize: fontSizes['h5.5'],
    color: colors.darkBlueGray,
    paddingHorizontal: normalizeSize(10),
  },
  paperPlaneIcon: {
    marginRight: 3,
    marginTop: 3,
  },
  topBorder: {
    position: 'absolute',
    width: '100%',
    height: 1,
    backgroundColor: colors.darkBlueGray,
    top: 0,
    zIndex: 1,
  },
  attachmentSelectorContainer: {
    width: '100%',
  },
  recordingDot: {
    width: normalizeSize(12),
    height: normalizeSize(12),
    borderRadius: normalizeSize(6),
    backgroundColor: colors.brickRed,
  },
  recordingSliderTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  recordingSliderDotContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  audioRecordingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flex: 1,
  },
  cancelButton: {
    marginRight: 130,
  },
});

export default SendMessageFooter;
