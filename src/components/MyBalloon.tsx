import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import CustomText from '~components/CustomText';
import dayjs from 'dayjs';
import Carousel from 'react-native-reanimated-carousel';

interface MyBalloonProps {
  message: string;
  messageTime: string;
  attachments: Array<any>;
  read?: number;
}

const MyBalloon: React.FC<MyBalloonProps> = ({
  message,
  messageTime,
  read,
  attachments = [],
}) => {
  const attachmentsWithMetadata = attachments.map((attachment: any) => {
    return {
      id: attachment.id,
      data: attachment.data,
      attachmentMetadata: JSON.parse(attachment.description),
    };
  });

  const attachmentsPresent = attachments.length > 0;

  const isImage = type => {
    return type.includes('image');
  };

  const renderAttachment = (attachment, size) => {
    const { attachmentMetadata } = attachment;
    const imageSize = size || { width: 250, height: 250 }; // Default size for a single attachment

    if (isImage(attachmentMetadata.type)) {
      return (
        <View
          style={{
            width: imageSize.width,
            height: imageSize.height,
            borderRadius: 15,
            backgroundColor: 'grey', // Placeholder for image background
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          {/* Placeholder or actual Image component */}
          <CustomText
            text="Image Placeholder"
            color={colors.shadowBlue}
            variant={'h4'}
            weight={'regular'}
          />
        </View>
      );
    } else {
      return (
        <View
          style={{
            width: imageSize.width,
            height: imageSize.height,
            borderRadius: 15,
            backgroundColor: 'lightgrey', // Placeholder color for files
            justifyContent: 'center',
            alignItems: 'center',
          }}>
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
    const renderGroup = group => (
      <View style={styles.attachmentGrid}>
        {group.map(attachment => (
          <View key={attachment.id} style={styles.attachmentCell}>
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
          width={250} // Adjust based on your layout needs
          height={260} // Adjust to fit two rows of attachments
          autoPlay={false}
          data={groups}
          renderItem={({ item }) => renderGroup(item)}
        />
      );
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.dateContainer}>
        <CustomText
          variant={'h5'}
          text={dayjs(messageTime).format('h:mm A')}
          weight={'medium'}
          color={colors.shadowBlue}
        />
      </View>
      <View
        style={[
          styles.balloon,
          attachmentsPresent && styles.balloonWithAttachments,
        ]}>
        {renderAttachments()}
        <CustomText
          variant={'h6'}
          text={message}
          weight={'regular'}
          color={colors.shadowBlue}
          customStyle={attachmentsPresent && styles.text}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: colors.white,
    flexDirection: 'row',
    marginTop: normalizeSize(20),
  },
  balloonWithAttachments: {
    paddingHorizontal: normalizeSize(10),
    paddingTop: normalizeSize(10),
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
  text: {
    marginLeft: normalizeSize(15),
  },
  attachmentGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    width: 260, // Width of carousel, ensure it matches the carousel width
  },
  attachmentCell: {
    width: 120, // Width of each attachment cell
    height: 120, // Height of each attachment cell
    marginBottom: 10, // Space between rows
    marginRight: 10, // Space between columns
  },
});

export default MyBalloon;
