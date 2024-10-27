import React, { useCallback, useMemo } from 'react';
import ImageView from 'react-native-image-viewing';
import { StyleSheet, View, Pressable, StatusBar } from 'react-native';
import CustomText from './CustomText';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import ImageModalShare from '~assets/icons/image-modal-share.svg';
import ImageModalLeftArrow from '~assets/icons/image-modal-left-arrow.svg';
import ImageModalForward from '~assets/icons/image-modal-forward.svg';
import Spacer from '~components/Spacer';
import Share from 'react-native-share';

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
            variant={'h6'}
            weight={'medium'}
          />
          <Spacer vertical distance={'h5'} />
        </View>
      );
    },
    [images.length],
  );

  const handleExternalShare = useCallback(async () => {
    const urls = images.map(img => img.uri);

    if (images.length > 0) {
      try {
        // TODO: Check if we need to handle the response
        const shareResponse = await Share.open({ urls });
      } catch (error) {
        console.log('Error sharing image', error);
      }
    }
  }, [images]);

  const renderHeaderComponent = useCallback(() => {
    return (
      <>
        <Spacer vertical distance={'h5'} />
        <View style={styles.header}>
          <Pressable
            hitSlop={{ left: 10, right: 10, top: 10, bottom: 10 }}
            onPress={handleClose}>
            <ImageModalLeftArrow />
          </Pressable>
          <View style={styles.headerRightButtons}>
            <Pressable
              hitSlop={{ left: 10, right: 10, top: 10, bottom: 10 }}
              onPress={handleExternalShare}>
              <ImageModalShare />
            </Pressable>
            <Spacer distance={'h5'} />
            <Pressable
              hitSlop={{ left: 10, right: 10, top: 10, bottom: 10 }}
              onPress={() => {}}>
              <ImageModalForward />
            </Pressable>
          </View>
        </View>
      </>
    );
  }, [handleClose, handleExternalShare]);

  const formattedImages = useMemo(() => {
    return images.map(img => ({ uri: img.uri }));
  }, [images]);

  if (formattedImages.length === 0) {
    return null;
  }

  return (
    <>
      {visible && (
        <StatusBar backgroundColor={colors.black} barStyle="light-content" />
      )}
      <ImageView
        images={formattedImages}
        imageIndex={0}
        visible={visible}
        onRequestClose={closeImageView}
        FooterComponent={renderImageFooter}
        HeaderComponent={renderHeaderComponent}
      />
    </>
  );
};

const styles = StyleSheet.create({
  footer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: normalizeSize(20),
    backgroundColor: 'transparent',
  },
  headerRightButtons: {
    flexDirection: 'row',
  },
});

export default ImageViewModal;
