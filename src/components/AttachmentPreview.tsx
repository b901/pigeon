import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { colors } from '~constants/colors.ts';
import normalizeSize from '~utils/normalizeSize';
import { RemoveAttachment } from '~assets/icons';
import RoundButton from '~components/RoundButton.tsx';

type AttachmentSelectorProps = {
  attachment: any;
  handleRemoveAttachment: () => void;
};

const AttachmentPreview = ({
  attachment,
  handleRemoveAttachment,
}: AttachmentSelectorProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: attachment }} style={styles.image} />
        <RoundButton
          icon={RemoveAttachment}
          backgroundColor={colors.primaryBlue}
          onPress={handleRemoveAttachment}
          customStyle={styles.closeButton}
        />
      </View>
    </View>
  );
};

const IMAGE_SIZE = normalizeSize(54);
const CLOSE_BUTTON_SIZE = normalizeSize(20);

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: normalizeSize(86),
    backgroundColor: colors.darkestBlue,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: normalizeSize(30),
  },
  imageContainer: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE,
    borderRadius: normalizeSize(10),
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
