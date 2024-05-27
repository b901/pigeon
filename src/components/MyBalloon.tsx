import React, { useState } from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import CustomText from '~components/CustomText';
import dayjs from 'dayjs';
import Carousel from 'react-native-reanimated-carousel';

type Attachment = {
  id: string;
  description: string;
  data: {
    base64: string;
  };
};

type AttachmentWithMetadata = {
  id: string;
  data: {
    base64: string;
  };
  attachmentMetadata: {
    type: string;
    fileName: string;
  };
};

type MyBalloonProps = {
  message: string;
  messageTime: string;
  attachments: Array<Attachment>;
  read?: number;
};

const MyBalloon: React.FC<MyBalloonProps> = ({
  message,
  messageTime,
  read,
  attachments = [],
}) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const attachmentsWithMetadata = attachments.map((attachment: any) => {
    return {
      id: attachment.id,
      data: attachment.data,
      attachmentMetadata: JSON.parse(attachment.description),
    };
  });

  const attachmentsPresent = attachments.length > 0;

  const isImage = (type: string) => {
    return type.includes('image');
  };

  const renderPagination = (total: number, currentIndex: number) => {
    return (
      <View
        style={[
          styles().paginationContainer,
          message ? styles().paginationContainerWithCaption : null,
        ]}>
        {Array.from({ length: total }, (_, index) => (
          <View
            key={index}
            style={[
              styles().paginationDot,
              currentIndex === index
                ? styles().activePaginationDot
                : styles().inactivePaginationDot,
            ]}
          />
        ))}
      </View>
    );
  };

  const onSnapToItem = (idx: number) => {
    setActiveSlide(idx);
  };

  const renderAttachment = (
    attachment: AttachmentWithMetadata,
    size?: { width: number; height: number },
  ) => {
    const { attachmentMetadata, data } = attachment;
    const imageSize = size || { width: 250, height: 250 };

    if (isImage(attachmentMetadata.type)) {
      return (
        <Image
          source={{ uri: data.base64 }}
          style={styles(imageSize).imageAttachment}
        />
      );
    } else {
      return (
        <View style={styles(imageSize).fileAttachment}>
          <CustomText
            text={attachmentMetadata.fileName}
            color={colors.shadowBlue}
            variant={'h4'}
            weight={'regular'}
          />
        </View>
      );
    }
  };

  const renderAttachments = () => {
    // Divide attachments into groups of four for the 2x2 grid
    const groups = [];
    for (let i = 0; i < attachmentsWithMetadata.length; i += 4) {
      groups.push(attachmentsWithMetadata.slice(i, i + 4));
    }

    // Render function for each group (each slide in the carousel)
    const renderGroup = (group: Array<AttachmentWithMetadata>) => (
      <View style={styles().attachmentGrid}>
        {group.map((attachment: AttachmentWithMetadata, index: number) => (
          <View
            key={attachment.id}
            style={[
              styles().attachmentCell,
              (index >= 2 || attachments.length === 2) &&
                styles().attachmentCellMarginBottomZero,
            ]}>
            {renderAttachment(attachment, { width: 120, height: 120 })}
          </View>
        ))}
      </View>
    );

    if (!attachmentsPresent) {
      return null;
    } else if (attachments.length === 1) {
      return renderAttachment(attachmentsWithMetadata[0]);
    } else if (attachments.length <= 4) {
      return renderGroup(attachmentsWithMetadata);
    } else {
      return (
        <Carousel
          loop
          pagingEnabled
          style={styles().carousel}
          onSnapToItem={onSnapToItem}
          width={260}
          height={260}
          data={groups}
          renderItem={({ item }) => renderGroup(item)}
        />
      );
    }
  };

  return (
    <View style={styles().container}>
      <View style={styles().dateContainer}>
        <CustomText
          variant={'h5'}
          text={dayjs(messageTime).format('h:mm A')}
          weight={'medium'}
          color={colors.shadowBlue}
        />
      </View>
      <View
        style={[
          styles().balloon,
          attachmentsPresent && styles().balloonWithAttachments,
        ]}>
        {renderAttachments()}
        {attachments.length > 4 &&
          renderPagination(Math.ceil(attachments.length / 4), activeSlide)}
        <View
          style={
            attachmentsPresent && message ? styles().captionContainer : null
          }>
          <CustomText
            variant={'h6'}
            text={message}
            weight={'regular'}
            color={colors.shadowBlue}
          />
        </View>
      </View>
    </View>
  );
};

const styles = (imageSize?: { width: number; height: number }) =>
  StyleSheet.create({
    container: {
      width: '100%',
      backgroundColor: colors.white,
      flexDirection: 'row',
      marginTop: normalizeSize(20),
    },
    balloonWithAttachments: {
      paddingHorizontal: normalizeSize(10),
      paddingTop: normalizeSize(10),
      paddingBottom: 0,
      alignItems: 'flex-start',
    },
    balloon: {
      maxWidth: normalizeSize(270),
      minHeight: normalizeSize(47),
      borderTopRightRadius: normalizeSize(47 / 2),
      borderTopLeftRadius: normalizeSize(47 / 2),
      borderBottomLeftRadius: normalizeSize(47 / 2),
      backgroundColor: colors.tertiaryBlue,
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: normalizeSize(15),
      paddingHorizontal: normalizeSize(25),
    },
    dateContainer: {
      flex: 1,
      alignItems: 'flex-start',
      justifyContent: 'center',
    },
    captionContainer: {
      marginLeft: normalizeSize(15),
      paddingVertical: normalizeSize(15),
    },
    attachmentGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'flex-start',
      width: normalizeSize(260),
    },
    attachmentCell: {
      width: normalizeSize(120),
      height: normalizeSize(120),
      marginBottom: normalizeSize(10),
      marginRight: normalizeSize(10),
    },
    attachmentCellMarginBottomZero: {
      marginBottom: 0,
    },
    paginationContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: normalizeSize(10),
      alignSelf: 'center',
    },
    paginationContainerWithCaption: {
      marginBottom: -normalizeSize(15),
    },
    paginationDot: {
      width: normalizeSize(8),
      height: normalizeSize(8),
      borderRadius: normalizeSize(4),
      marginHorizontal: normalizeSize(4),
    },
    activePaginationDot: {
      backgroundColor: colors.white,
    },
    inactivePaginationDot: {
      borderColor: colors.white,
      borderWidth: 1,
    },
    carousel: {
      borderRadius: normalizeSize(15),
    },
    imageAttachment: {
      width: imageSize?.width,
      height: imageSize?.height,
      borderRadius: normalizeSize(15),
      backgroundColor: 'grey',
      justifyContent: 'center',
      alignItems: 'center',
    },
    fileAttachment: {
      width: imageSize?.width,
      height: imageSize?.height,
      borderRadius: normalizeSize(15),
      backgroundColor: 'lightgrey',
      justifyContent: 'center',
      alignItems: 'center',
    },
  });

export default MyBalloon;
