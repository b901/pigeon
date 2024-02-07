import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import CustomText from '~components/CustomText';
import dayjs from 'dayjs';

interface TheirBalloonProps {
  message: string;
  messageTime: string;
  read?: number;
}

const TheirBalloon: React.FC<TheirBalloonProps> = ({
  message,
  messageTime,
  read,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.balloon}>
        <CustomText
          variant={'h6'}
          text={message}
          weight={'regular'}
          color={colors.white}
        />
      </View>
      <View style={styles.dateContainer}>
        <CustomText
          variant={'h5'}
          text={dayjs(messageTime).format('h:mm A')}
          weight={'medium'}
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
    borderBottomRightRadius: normalizeSize(47 / 2),
    borderBottomLeftRadius: normalizeSize(47 / 2),
    backgroundColor: colors.primaryBlue,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: normalizeSize(15),
    paddingHorizontal: normalizeSize(25),
  },
  dateContainer: {
    flex: 1,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
});

export default TheirBalloon;
