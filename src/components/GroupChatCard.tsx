import React from 'react';
import { View, Pressable, Image, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import { MutedBell } from '~assets/icons';
import CustomText from '~components/CustomText';
import normalizeSize from '~utils/normalizeSize';
import { colors } from '~constants/colors';
import SCREENS from '~constants/screens';
import Spacer from '~components/Spacer';

interface GroupChatCardProps {
  isLast?: boolean;
  muted?: boolean;
}

export const GroupChatCard: React.FC<GroupChatCardProps> = ({
  isLast,
  muted,
}) => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.pressableContainer}
        onPress={() => navigation.navigate(SCREENS.GROUP_CHAT)}>
        <View style={styles.imageContainer}>
          <Image
            source={require('~assets/images/avatarPlaceholder.png')}
            style={styles.topImage}
          />
          <Image
            source={require('~assets/images/avatarPlaceholder.png')}
            style={styles.bottomImage}
          />
        </View>
        <View style={styles.textContainer}>
          <View style={styles.headlineContainer}>
            <CustomText
              variant={'h4'}
              color={colors.black}
              text={'Family Chat'}
              weight={'medium'}
            />
            <Spacer distance={'h6'} />
            {muted && <MutedBell />}
          </View>
          <CustomText
            variant={'h6'}
            color={colors.darkGray}
            weight={'regular'}
            text={'Hey everyone, we need to discuss discuss discuss'}
            numberOfLines={1}
          />
          <LinearGradient
            pointerEvents={'none'}
            colors={['rgba(255, 255, 255, 0)', colors.white]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.gradient}
          />
        </View>
        <View style={styles.dateContainer}>
          <CustomText
            text={'09:22 AM'}
            color={colors.shadowBlue}
            variant={'h7'}
            weight={'medium'}
          />
          <View style={styles.dot}>
            <CustomText
              variant={'h7'}
              text={'2'}
              color={colors.white}
              weight={'medium'}
            />
          </View>
        </View>
      </Pressable>
      {!isLast && <View style={styles.bottomBorder} />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { paddingHorizontal: normalizeSize(30), alignItems: 'center' },
  pressableContainer: {
    height: normalizeSize(110),
    width: '100%',
    flexDirection: 'row',
  },
  imageContainer: {
    height: '100%',
    width: normalizeSize(55),
  },
  topImage: {
    width: normalizeSize(45),
    height: normalizeSize(45),
    position: 'absolute',
    zIndex: 1,
    top: normalizeSize(28),
  },
  bottomImage: {
    width: normalizeSize(45),
    height: normalizeSize(45),
    position: 'absolute',
    top: normalizeSize(48),
    left: normalizeSize(16),
  },
  textContainer: {
    paddingLeft: normalizeSize(10),
    justifyContent: 'center',
    flex: 1,
  },
  headlineContainer: {
    flexDirection: 'row',
  },
  dateContainer: {
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  bottomBorder: {
    height: 1,
    width: '80%',
    backgroundColor: colors.bluishWhiteDark,
  },
  dot: {
    width: normalizeSize(19),
    height: normalizeSize(19),
    borderRadius: normalizeSize(19 / 2),
    backgroundColor: colors.primaryBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  gradient: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: 0,
    width: '50%',
  },
});

export default GroupChatCard;
