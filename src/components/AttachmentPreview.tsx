import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { colors } from '~constants/colors.ts';
import normalizeSize from '~utils/normalizeSize';
import { RemoveAttachment } from '~assets/icons';
import RoundButton from '~components/RoundButton.tsx';
import { isBase64Image } from '~utils/strings.ts';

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
};

const AttachmentPreview = ({
  attachment,
  handleRemoveAttachment,
}: AttachmentSelectorProps) => {
  const removeAttachment = () => {
    handleRemoveAttachment(attachment.id);
  };

  if (isBase64Image(attachment.data.base64)) {
    return (
      <View style={styles.imageContainer}>
        <Image source={{ uri: attachment.data.base64 }} style={styles.image} />
        <RoundButton
          icon={RemoveAttachment}
          backgroundColor={colors.primaryBlue}
          onPress={removeAttachment}
          customStyle={styles.closeButton}
        />
      </View>
    );
  }
};

const IMAGE_SIZE = normalizeSize(54);
const CLOSE_BUTTON_SIZE = normalizeSize(20);

const styles = StyleSheet.create({
  imageContainer: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE,
    borderRadius: normalizeSize(10),
    marginRight: normalizeSize(13),
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: normalizeSize(10),
  },
  closeButton: {
    position: 'absolute',
    width: CLOSE_BUTTON_SIZE,
    height: CLOSE_BUTTON_SIZE,
    right: -CLOSE_BUTTON_SIZE / 2,
    top: -IMAGE_SIZE - CLOSE_BUTTON_SIZE / 2,
    zIndex: 1,
    backgroundColor: colors.darkBlueGray,
  },
});

export default AttachmentPreview;
