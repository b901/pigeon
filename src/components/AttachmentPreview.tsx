import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { colors } from '~constants/colors.ts';
import normalizeSize from '~utils/normalizeSize';
import {
  ArchiveAttachment,
  AudioAttachment,
  DocumentAttachment,
  RemoveAttachment,
  VideoAttachment,
} from '~assets/icons';
import RoundButton from '~components/RoundButton.tsx';
import { checkFileType, convertToKiloBytes } from '~utils/strings.ts';
import CustomText from '~components/CustomText.tsx';
import Spacer from '~components/Spacer.tsx';

type Attachment = {
  id: string;
  description: string;
  data: {
    base64: string;
  };
};

type AttachmentSelectorProps = {
  attachment: Attachment;
  handleRemoveAttachment: (id: string) => void;
  messageSendingLoading: boolean;
};

const AttachmentPreview = ({
  attachment,
  handleRemoveAttachment,
  messageSendingLoading,
}: AttachmentSelectorProps) => {
  const attachmentMetadata = JSON.parse(attachment.description);
  const attachmentType = checkFileType(attachmentMetadata.type);

  const removeAttachment = () => {
    handleRemoveAttachment(attachment.id);
  };

  const isAttachmentImage = attachmentType === 'image';

  const isAttachmentFile =
    attachmentType === 'document' ||
    attachmentType === 'video' ||
    attachmentType === 'audio' ||
    attachmentType === 'archive';

  const renderAttachmentFileIcon = () => {
    if (attachmentType === 'document') {
      return <DocumentAttachment style={styles.icon} />;
    } else if (attachmentType === 'video') {
      return <VideoAttachment style={styles.icon} />;
    } else if (attachmentType === 'audio') {
      return <AudioAttachment style={styles.icon} />;
    } else if (attachmentType === 'archive') {
      return <ArchiveAttachment style={styles.icon} />;
    }
  };

  if (isAttachmentImage) {
    return (
      <>
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: attachment.data.base64 }}
            style={styles.image}
          />
        </View>
        <RoundButton
          icon={RemoveAttachment}
          backgroundColor={colors.primaryBlue}
          onPress={removeAttachment}
          customStyle={styles.imageCloseButton}
          disabled={messageSendingLoading}
        />
      </>
    );
  } else if (isAttachmentFile) {
    return (
      <>
        <View style={styles.fileContainer}>
          {renderAttachmentFileIcon()}
          <Spacer distance={'h6'} />
          <View style={styles.fileTextContainer}>
            <CustomText
              variant={'h6'}
              text={attachmentMetadata.fileName}
              weight={'regular'}
              color={colors.white}
              numberOfLines={1}
              ellipsizeMode={'middle'}
            />
            <Spacer distance={'h7'} vertical />
            <CustomText
              variant={'h8'}
              text={convertToKiloBytes(attachmentMetadata.fileSize)}
              weight={'light'}
              color={colors.darkBlueGray}
            />
          </View>
        </View>
        <RoundButton
          icon={RemoveAttachment}
          backgroundColor={colors.primaryBlue}
          onPress={removeAttachment}
          customStyle={styles.fileCloseButton}
        />
      </>
    );
  }
};

const IMAGE_SIZE = normalizeSize(54);
const FILE_CONTAINER_HEIGHT = normalizeSize(54);
const FILE_CONTAINER_WIDTH = normalizeSize(157);
const CLOSE_BUTTON_SIZE = normalizeSize(20);

const styles = StyleSheet.create({
  fileContainer: {
    width: FILE_CONTAINER_WIDTH,
    height: FILE_CONTAINER_HEIGHT,
    borderRadius: normalizeSize(10),
    marginRight: normalizeSize(13),
    backgroundColor: colors.darkMidnightBlue,
    flexDirection: 'row',
    alignItems: 'center',
  },
  imageContainer: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE,
    borderRadius: normalizeSize(10),
    marginRight: normalizeSize(13),
  },
  fileTextContainer: {
    maxWidth: '60%',
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: normalizeSize(10),
  },
  icon: {
    marginLeft: normalizeSize(13),
  },
  imageCloseButton: {
    position: 'absolute',
    width: CLOSE_BUTTON_SIZE,
    height: CLOSE_BUTTON_SIZE,
    right: 3,
    top: -10,
    zIndex: 1,
    backgroundColor: colors.darkBlueGray,
  },
  fileCloseButton: {
    position: 'absolute',
    width: CLOSE_BUTTON_SIZE,
    height: CLOSE_BUTTON_SIZE,
    right: 3,
    top: -10,
    zIndex: 1,
    backgroundColor: colors.darkBlueGray,
  },
});

export default AttachmentPreview;
