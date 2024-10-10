import React, { useCallback, useMemo } from 'react';
import ImageView from 'react-native-image-viewing';
import { StyleSheet, View } from 'react-native';
import CustomText from './CustomText';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';

type ImageViewModalProps = {
  images: { uri: string }[];
  visible: boolean;
  handleClose: () => void;
};

const ImageViewModal = ({
  images,
  visible,
  handleClose,
}: ImageViewModalProps) => {
  const closeImageView = useCallback(() => {
    handleClose();
  }, [handleClose]);

  const renderImageFooter = useCallback(
    ({ imageIndex }: { imageIndex: number }) => {
      let realIndex = imageIndex;
      if (imageIndex >= images.length) {
        realIndex = 0;
      }

      return (
        <View style={styles.footer}>
          <CustomText
            text={`${realIndex + 1} / ${images.length}`}
            color={colors.white}
            variant="h6"
            weight="medium"
          />
        </View>
      );
    },
    [images.length],
  );

  const formattedImages = useMemo(() => {
    return images.map(img => ({ uri: img.uri }));
  }, [images]);

  if (formattedImages.length === 0) {
    return null;
  }

  return (
    <ImageView
      images={formattedImages}
      imageIndex={0}
      visible={visible}
      onRequestClose={closeImageView}
      FooterComponent={renderImageFooter}
    />
  );
};

const styles = StyleSheet.create({
  footer: {
    height: normalizeSize(64),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.black,
  },
});

export default ImageViewModal;
