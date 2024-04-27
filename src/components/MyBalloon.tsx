import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import CustomText from '~components/CustomText';
import dayjs from 'dayjs';

interface MyBalloonProps {
  message: string;
  messageTime: string;
  attachments: any;
  read?: number;
}

const MyBalloon: React.FC<MyBalloonProps> = ({
  message,
  messageTime,
  read,
  attachments,
}) => {
  const mappedAttachments = attachments.map((attachment: any) => {
    return {
      id: attachment.id,
      data: attachment.data,
      attachmentMetadata: JSON.parse(attachment.description),
    };
  });

  console.log(mappedAttachments);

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
      <View style={styles.balloon}>
        <CustomText
          variant={'h6'}
          text={message}
          weight={'regular'}
          color={colors.shadowBlue}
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
    paddingVertical: normalizeSize(10),
  },
  balloon: {
    maxWidth: normalizeSize(236),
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
});

export default MyBalloon;
