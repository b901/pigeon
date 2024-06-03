import React from 'react';
import { View, StyleSheet, TextInput, Platform } from 'react-native';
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
import { Inter_400Regular, useFonts } from '@expo-google-fonts/inter';
import ReplyBox from '~components/ReplyBox';
import AttachmentSelector from '~components/AttachmentSelector.tsx';
import AttachmentsList from '~components/AttachmentsList.tsx';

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
  attachmentAddingLoading: boolean;
  messageSendingLoading: boolean;
  audioRecordingTime: number;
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
  audioRecordingTime,
}) => {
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
          backgroundColor={colors.primaryBlue}
          onPressIn={handleStartAudioRecording}
          onPressOut={handleStopAudioRecording}
        />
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
});

export default SendMessageFooter;
