import React from 'react';
import { View, StyleSheet, TextInput, Platform, Pressable } from 'react-native';
import IconButton from '~components/IconButton';
import RoundButton from '~components/RoundButton';
import {
  BluePaperClip,
  PaperClip,
  PaperPlane,
  Microphone,
  DoubleChevronLeft,
} from '~assets/icons';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { fontSizes } from '~constants/fonts';
import { Inter_400Regular, useFonts } from '@expo-google-fonts/inter';
import ReplyBox from '~components/ReplyBox';
import AttachmentSelector from '~components/AttachmentSelector.tsx';
import AttachmentsList from '~components/AttachmentsList.tsx';
import CustomText from '~components/CustomText.tsx';
import Spacer from '~components/Spacer.tsx';
import AudioRecorderPlayer from 'react-native-audio-recorder-player';

interface ISendMessageFooterProps {
  chatText: string;
  setChatText: (text: string) => void;
  attachments: [];
  handleSendMessage: () => void;
  handleOpenImagePicker: () => void;
  handleOpenCamera: () => void;
  handleRemoveAttachment: (id: string) => void;
  handleOpenDocumentPicker: () => void;
  handleOpenContacts: () => void;
  handleOpenGoogleMaps: () => void;
  handleStartAudioRecording: () => void;
  handleStopAudioRecording: () => void;
  handleCancelAudioRecording: () => void;
  attachmentAddingLoading: boolean;
  messageSendingLoading: boolean;
  isAudioRecordingInProgress: boolean;
  audioRecordingTime: number;
  audioRecorderPlayer: AudioRecorderPlayer;
}

const SendMessageFooter: React.FC<ISendMessageFooterProps> = ({
  chatText,
  setChatText,
  attachments,
  handleSendMessage,
  handleOpenImagePicker,
  handleOpenCamera,
  handleRemoveAttachment,
  handleOpenDocumentPicker,
  handleOpenContacts,
  handleOpenGoogleMaps,
  attachmentAddingLoading,
  messageSendingLoading,
  handleStartAudioRecording,
  handleStopAudioRecording,
  handleCancelAudioRecording,
  isAudioRecordingInProgress,
  audioRecordingTime,
  audioRecorderPlayer,
}) => {
  const [audioRecordingCanceled, setAudioRecordingCanceled] =
    React.useState(false);
  const [attachmentBoxVisible, setAttachmentBoxVisible] = React.useState(false);
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
  });

  const toggleAttachmentBox = () => {
    setAttachmentBoxVisible(!attachmentBoxVisible);
  };

  if (!fontsLoaded) {
    return null;
  }

  const attachmentsPresent = attachments?.length > 0 || attachmentAddingLoading;

  const shouldRenderTopBorder = attachmentBoxVisible || attachmentsPresent;

  const cancelAudioRecording = () => {
    setAudioRecordingCanceled(true);
    handleCancelAudioRecording();
  };

  const handleSetAudioRecordingCanceled = () =>
    setAudioRecordingCanceled(false);

  const renderCorrectRoundButton = () => {
    if (chatText || attachmentsPresent) {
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
          shouldExpand
          disabled={messageSendingLoading}
          loading={messageSendingLoading}
          shouldReset={audioRecordingCanceled}
          reset={handleSetAudioRecordingCanceled}
        />
      );
    }
  };

  const renderRecordingProgressOrTextInput = () => {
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
          <Pressable onPress={cancelAudioRecording} hitSlop={15}>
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
            value={chatText}
            onChangeText={setChatText}
            style={styles.textInput}
            placeholderTextColor={colors.darkBlueGray}
            placeholder={
              attachmentsPresent ? 'Add caption...' : 'Type something...'
            }
            multiline
            scrollEnabled
          />
        </>
      );
    }
  };

  return (
    <>
      {/*<ReplyBox />*/}
      {attachmentsPresent && (
        <AttachmentsList
          attachments={attachments}
          handleRemoveAttachment={handleRemoveAttachment}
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
