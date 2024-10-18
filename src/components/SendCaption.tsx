import React, { useState, useCallback } from 'react';
import { View, StyleSheet, TextInput, Platform } from 'react-native';
import RoundButton from '~components/RoundButton';
import { PaperPlane } from '~assets/icons';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { fontSizes } from '~constants/fonts';
import Spacer from '~components/Spacer';
import { useRealm } from '@realm/react';
import { sendMessage, generateNewUUID } from '~utils/cryptographyHelpers';
import { useSocket } from '~providers/SocketProvider';
import { useShareMenu } from '~providers/ShareMenuProvider';
import * as FileSystem from 'expo-file-system';
import { REALM_SCHEMA_NAMES } from '~constants/keys';
import useMediaCompressor from '~hooks/useMediaCompressor';
import { useNavigation } from '@react-navigation/native';
import SCREENS from '~constants/screens';
import { checkFileType } from '~utils/strings';

type SendCaptionProps = {
  setSendingMessagesLoading: (loading: boolean) => void;
  setSelectedContacts: (contacts: any[]) => void;
  selectedContacts: any[];
  sendingMessagesLoading: boolean;
};

const SendCaption = ({
  setSendingMessagesLoading,
  setSelectedContacts,
  selectedContacts,
  sendingMessagesLoading,
}: SendCaptionProps) => {
  const navigation = useNavigation<any>();
  const [caption, setCaption] = useState('');
  const realm = useRealm();
  const { socketSendMessage } = useSocket();
  const { sharedData, handleReset } = useShareMenu();
  const { compressMedia, isLoading, error } = useMediaCompressor();

  console.log(sharedData);

  const handleSendMessages = useCallback(async () => {
    try {
      setSendingMessagesLoading(true);

      let attachments = [];

      for (let data of sharedData) {
        let fileBase64: string | null = null;
        let fileUri = data.data;
        let newFileName;

        // Handle Android 'content://' URIs
        if (Platform.OS === 'android' && fileUri.startsWith('content://')) {
          try {
            const originalFileName =
              fileUri.split('/').pop() || `temp_${Date.now()}`;
            const mimeType = data.mimeType;
            const extension = mimeType.split('/')[1];
            newFileName = originalFileName.includes('.')
              ? originalFileName
              : `${originalFileName}.${extension}`;
            const newPath = `${FileSystem.cacheDirectory}${newFileName}`;

            await FileSystem.copyAsync({
              from: fileUri,
              to: newPath,
            });

            fileUri = newPath;
            console.log(`Copied file to: ${newPath}`);
          } catch (copyError) {
            console.error('File Copy Error:', copyError);
            setSendingMessagesLoading(false);
            return;
          }
        }

        if (!fileUri) {
          console.warn('No file URI found for data:', data);
          continue;
        }

        const fileType = checkFileType(data.mimeType);

        if (
          fileType === 'audio' ||
          fileType === 'video' ||
          fileType === 'image'
        ) {
          const compressed = await compressMedia(fileUri, data.mimeType);
          if (compressed.success && compressed.base64) {
            fileBase64 = compressed.base64;
          } else {
            console.warn(`Compression failed for file: ${fileUri}`);
            continue; // Skip this attachment
          }
        } else {
          try {
            fileBase64 = await FileSystem.readAsStringAsync(fileUri, {
              encoding: FileSystem.EncodingType.Base64,
            });
          } catch (readError) {
            console.warn(`Read error for file: ${fileUri}`);
            continue;
          }
        }

        if (fileBase64) {
          const attachmentMetadata = JSON.stringify({
            type: data.mimeType,
            fileName: newFileName,
          });

          const attachment = {
            id: generateNewUUID(),
            description: attachmentMetadata,
            data: {
              base64: fileBase64,
            },
          };

          attachments.push(attachment);
        }
      }

      let tempChatId;

      for (let contact of selectedContacts) {
        const chat: any = realm
          .objects(REALM_SCHEMA_NAMES.CHAT)
          .filtered('members CONTAINS $0', contact._id)[0];

        if (selectedContacts.length === 1) {
          tempChatId = chat._id;
        }

        if (chat) {
          await sendMessage(
            realm,
            socketSendMessage,
            contact.myDid,
            contact.theirDid,
            chat._id,
            caption,
            attachments,
          );
        } else {
          console.log(`No chat found for contact: ${contact._id}`);
        }
      }

      setCaption('');
      setSelectedContacts([]);
      handleReset();
      setSendingMessagesLoading(false);

      if (tempChatId) {
        navigation.reset({
          index: 1,
          routes: [
            {
              name: SCREENS.TAB_NAVIGATOR,
              state: {
                routes: [{ name: SCREENS.HOME }],
              },
            },
            {
              name: SCREENS.CHAT,
              params: { chatId: tempChatId, fromShareMenu: true },
            },
          ],
        });
      } else {
        navigation.reset({
          index: 0,
          routes: [
            {
              name: SCREENS.TAB_NAVIGATOR,
              state: {
                routes: [{ name: SCREENS.HOME }],
              },
            },
          ],
        });
      }
    } catch (err) {
      console.log('Error sending messages: ', err);
      setSendingMessagesLoading(false);
    }
  }, [
    setSendingMessagesLoading,
    selectedContacts,
    realm,
    socketSendMessage,
    caption,
    handleReset,
    setSelectedContacts,
    sharedData,
    compressMedia,
    navigation,
  ]);

  return (
    <View style={styles.container}>
      <TextInput
        placeholder={'Add a caption...'}
        onChangeText={setCaption}
        value={caption}
        style={styles.textInput}
        placeholderTextColor={colors.darkGray}
        multiline
      />
      <Spacer distance={'h5'} />
      <RoundButton
        icon={PaperPlane}
        backgroundColor={colors.primaryBlue}
        customIconStyle={styles.icon}
        onPress={handleSendMessages}
        disabled={sendingMessagesLoading || isLoading}
        loading={sendingMessagesLoading || isLoading}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: 'transparent',
    paddingHorizontal: normalizeSize(26),
    marginBottom: normalizeSize(40),
    minHeight: normalizeSize(38),
    maxHeight: normalizeSize(120),
  },
  textInput: {
    flex: 1,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.bluishWhiteDark,
    borderRadius: normalizeSize(20),
    paddingHorizontal: normalizeSize(19),
    paddingVertical:
      Platform.OS === 'ios' ? normalizeSize(10) : normalizeSize(5),
    fontFamily: 'Inter_400Regular',
    fontSize: fontSizes.h6,
    color: colors.darkGray,
  },
  icon: {
    marginRight: 3,
    marginTop: 3,
  },
});

export default SendCaption;
