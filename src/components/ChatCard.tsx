import React from 'react';
import { View, Pressable, Image, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import CustomText from '~components/CustomText';
import normalizeSize from '~utils/normalizeSize';
import { colors } from '~constants/colors';
import LinearGradient from 'react-native-linear-gradient';
import SCREENS from '~constants/screens';

interface ChatCardProps {
  isLast?: boolean;
}

export const ChatCard: React.FC<ChatCardProps> = ({ isLast }) => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.pressableContainer}
        onPress={() => navigation.navigate(SCREENS.CHAT)}>
        <View style={styles.imageContainer}>
          <Image
            source={require('~assets/images/avatarPlaceholder.png')}
            style={styles.image}
            resizeMode="cover"
          />
        </View>
        <View style={styles.textContainer}>
          <CustomText
            variant={'h4'}
            color={colors.black}
            text={'Jacob Jones'}
            weight={'medium'}
          />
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
    justifyContent: 'center',
  },
  image: {
    width: normalizeSize(55),
    height: normalizeSize(55),
  },
  textContainer: {
    paddingLeft: normalizeSize(10),
    justifyContent: 'center',
    flex: 1,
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

export default ChatCard;
