import React, { useState, useCallback, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Platform,
  Pressable,
  Linking,
  Alert,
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
import AudioRecorderPlayer, {
  AVEncodingOption,
} from 'react-native-audio-recorder-player';
import { useSocket } from '~providers/SocketProvider';
import { sendMessage, generateNewUUID } from '~utils/cryptographyHelpers';
import { useRealm } from '@realm/react';
import ReplyBox from './ReplyBox';
import useMediaCompressor from '~hooks/useMediaCompressor';
import { checkFileType } from '~utils/strings';
import {
  imageMimeTypes,
  videoMimeTypes,
  audioMimeTypes,
  archiveMimeTypes,
  documentMimeTypes,
} from '~constants/mimeTypes';
import PasteInput, {
  PastedFile,
  PasteInputRef,
} from '@mattermost/react-native-paste-input';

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

interface Attachment {
  id: string;
  description: string;
  data: {
    base64: string;
  };
}

const SendMessageFooter: React.FC<ISendMessageFooterProps> = ({
  audioRecorderPlayer,
  chatId,
  chatMember,
  repliedToMessage,
  setRepliedToMessage,
}) => {
  const pasteInputRef = useRef<PasteInputRef>(null);
  const realm = useRealm();
  const [newMessageText, setNewMessageText] = useState('');
  const [attachmentAddingLoading, setAttachmentAddingLoading] = useState(false);
  const [messageSendingLoading, setMessageSendingLoading] = useState(false);
  const [audioRecordingTime, setAudioRecordingTime] = useState(0);
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const { compressMedia, isLoading, error } = useMediaCompressor();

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
      const imageType = imagePickerResponse.assets?.[0].type || 'image/jpeg';

      if (!imageUri) {
        console.log('No image selected.');
        return;
      }

      try {
        setAttachmentAddingLoading(true);
        const compressedImage = await compressMedia(imageUri, imageType);

        if (compressedImage.success && compressedImage.base64) {
          const imageAttachment = {
            id: generateNewUUID(),
            description: imageMetadata,
            data: {
              base64: compressedImage.base64,
            },
          };

          setAttachments([...attachments, imageAttachment]);
        } else {
          console.log('Image compression failed.');
        }
      } catch (compressionError) {
        console.log('Error compressing image', compressionError);
      } finally {
        setAttachmentAddingLoading(false);
      }
    },
    [attachments, compressMedia],
  );

  const handleOpenCamera = useCallback(async () => {
    try {
      const imagePickerResponse = await launchCamera({
        mediaType: 'photo',
        includeBase64: false, // Not needed since we're using FFmpeg
      });

      await handleImage(imagePickerResponse);
    } catch (err) {
      console.log('Error launching camera', err);
    }
  }, [handleImage]);

  const handleOpenImagePicker = useCallback(async () => {
    try {
      const imagePickerResponse = await launchImageLibrary({
        mediaType: 'photo',
      });

      await handleImage(imagePickerResponse);
    } catch (err) {
      console.log('Error picking image', err);
    }
  }, [handleImage]);

  const handleOpenGoogleMaps = useCallback(() => {
    const googleMapsUrl = 'geo:';

    Linking.canOpenURL(googleMapsUrl)
      .then(supported => {
        if (supported) {
          Linking.openURL(googleMapsUrl).catch(err =>
            console.log('An error occurred', err),
          );
        } else {
          console.log('Google Maps is not available.');
        }
      })
      .catch(err => {
        console.log('An error occurred', err);
      });
  }, []);

  const handleOpenContacts = useCallback(async () => {
    try {
      const selectedContact = await selectContact();

      if (!selectedContact) {
        console.log('No contact selected.');
        return;
      }

      const contactTextMessage = `${selectedContact.name} \n ${selectedContact.phones[0]?.number}`;

      await sendMessage(
        realm,
        socketSendMessage,
        chatMember?.myDid,
        chatMember?.theirDid,
        chatId,
        contactTextMessage,
        attachments,
      );

      console.log('Contact message sent successfully.');
    } catch (err) {
      console.log('Error selecting contact', err);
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
    try {
      const supportedMimeTypes = [
        ...imageMimeTypes,
        ...videoMimeTypes,
        ...audioMimeTypes,
        ...archiveMimeTypes,
        ...documentMimeTypes,
      ];

      const result = await DocumentPicker.getDocumentAsync({
        type: supportedMimeTypes,
        copyToCacheDirectory: true,
      });

      if (result.canceled) {
        return;
      }

      const asset = result.assets[0];
      if (!asset) {
        console.log('No assets found in Document Picker result.');
        return;
      }

      const {
        uri: fileUri,
        mimeType: fileMimeType,
        size: fileSize,
        name: fileName,
      } = asset;

      if (!fileUri || !fileMimeType) {
        console.log('Invalid file selected.');
        return;
      }

      setAttachmentAddingLoading(true);

      const fileType = checkFileType(fileMimeType);

      if (
        fileType === 'image' ||
        fileType === 'video' ||
        fileType === 'audio'
      ) {
        const compressedFile = await compressMedia(fileUri, fileMimeType);

        if (compressedFile.success && compressedFile.base64) {
          const fileMetadata = JSON.stringify({
            fileSize,
            fileName,
            type: fileMimeType,
          });

          const fileAttachment = {
            id: generateNewUUID(),
            description: fileMetadata,
            data: {
              base64: compressedFile.base64,
            },
          };

          setAttachments([...attachments, fileAttachment]);
        } else {
          console.log('Media compression failed.');
        }
      } else if (fileType === 'document' || fileType === 'archive') {
        try {
          const fileBase64 = await FileSystem.readAsStringAsync(fileUri, {
            encoding: FileSystem.EncodingType.Base64,
          });

          const fileMetadata = JSON.stringify({
            fileSize,
            fileName,
            type: fileMimeType,
          });

          const fileAttachment = {
            id: generateNewUUID(),
            description: fileMetadata,
            data: {
              base64: `data:${fileMimeType};base64,${fileBase64}`,
            },
          };

          setAttachments([...attachments, fileAttachment]);
        } catch (readError) {
          console.log('Error reading file as base64:', readError);
        }
      } else {
        Alert.alert(
          'Unsupported File Type',
          'The selected file type is not supported. Please select a different file.',
        );
      }
    } catch (e) {
      console.log('Error in handleOpenDocumentPicker:', e);
    } finally {
      setAttachmentAddingLoading(false);
    }
  }, [attachments, compressMedia]);

  const handleSendMessage = useCallback(async () => {
    setMessageSendingLoading(true);

    try {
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
    } catch (err) {
      console.log('Error sending message:', err);
    } finally {
      setMessageSendingLoading(false);
    }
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
    } catch (err) {
      console.log('Error starting audio recording', err);
    }
  }, [audioRecorderPlayer]);

  const handleCancelAudioRecording = useCallback(async () => {
    try {
      await audioRecorderPlayer.stopRecorder();
      setAudioRecordingTime(0);
    } catch (err) {
      console.log('Error stopping audio recording', err);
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

      const audioRecordingAttachment = {
        id: generateNewUUID(),
        description: audioRecordingMetadata,
        data: {
          base64: `data:${type};base64,${audioRecordingBase64}`,
        },
      };

      await sendMessage(
        realm,
        socketSendMessage,
        chatMember?.myDid,
        chatMember?.theirDid,
        chatId,
        newMessageText,
        [audioRecordingAttachment],
        repliedToMessage,
      );

      setNewMessageText('');
      setRepliedToMessage(null);
    } catch (err) {
      console.log('Error stopping audio recording', err);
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
    setRepliedToMessage,
  ]);

  const renderCorrectRoundButton = useCallback(() => {
    if (newMessageText || attachmentsPresent) {
      return (
        <RoundButton
          icon={PaperPlane}
          backgroundColor={colors.primaryBlue}
          onPress={handleSendMessage}
          customIconStyle={styles.paperPlaneIcon}
          disabled={
            attachmentAddingLoading || messageSendingLoading || isLoading
          }
          loading={messageSendingLoading || isLoading}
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
          disabled={messageSendingLoading || isLoading}
          loading={messageSendingLoading || isLoading}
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
    isLoading,
  ]);

  const handlePaste = useCallback(
    (e: string | null | undefined, files: PastedFile[]) => {
      if (e) {
        console.error('Error pasting files:', e);
        Alert.alert('Error', 'Failed to paste files. Please try again.');
        return;
      }

      setAttachmentAddingLoading(true);

      const processFiles = async () => {
        try {
          for (const file of files) {
            const { fileName, fileSize, type, uri } = file;
            const fileType = checkFileType(type);

            let attachment: Attachment | undefined;

            if (
              fileType === 'image' ||
              fileType === 'video' ||
              fileType === 'audio'
            ) {
              const compressedFile = await compressMedia(uri, type);

              if (compressedFile.success && compressedFile.base64) {
                attachment = {
                  id: generateNewUUID(),
                  description: JSON.stringify({
                    fileName,
                    fileSize,
                    type,
                  }),
                  data: {
                    base64: compressedFile.base64,
                  },
                };
              } else {
                console.log('Media compression failed for:', fileName);
                continue;
              }
            } else if (fileType === 'document' || fileType === 'archive') {
              const fileBase64 = await FileSystem.readAsStringAsync(uri, {
                encoding: FileSystem.EncodingType.Base64,
              });

              attachment = {
                id: generateNewUUID(),
                description: JSON.stringify({
                  fileName,
                  fileSize,
                  type,
                }),
                data: {
                  base64: `data:${type};base64,${fileBase64}`,
                },
              };
            } else {
              console.log('Unsupported file type:', type);
              continue;
            }

            setAttachments((prevAttachments: Attachment[]) => [
              ...prevAttachments,
              attachment as Attachment,
            ]);
          }
        } catch (err) {
          console.error('Error handling pasted files:', err);
          Alert.alert(
            'Error',
            'Failed to process pasted files. Please try again.',
          );
        } finally {
          setAttachmentAddingLoading(false);
        }
      };

      processFiles();
    },
    [compressMedia, setAttachments, setAttachmentAddingLoading],
  );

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
            disabled={
              attachmentAddingLoading || messageSendingLoading || isLoading
            }
          />
          <View style={styles.verticalSeparator} />
          <PasteInput
            ref={pasteInputRef}
            disableCopyPaste={false}
            value={newMessageText}
            onChangeText={setNewMessageText}
            style={styles.textInput}
            placeholderTextColor={colors.darkBlueGray}
            placeholder={
              attachmentsPresent ? 'Add a caption...' : 'Type something...'
            }
            multiline
            scrollEnabled
            onPaste={handlePaste}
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
    isLoading,
    handlePaste,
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
    paddingHorizontal: normalizeSize(20),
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
