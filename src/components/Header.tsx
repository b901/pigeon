import React from 'react';
import {
  View,
  StyleSheet,
  Platform,
  Image,
  ImageSourcePropType,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import normalizeSize from '~utils/normalizeSize';
import { colors } from '~constants/colors';
import Spacer from '~components/Spacer';
import LinearGradient from 'react-native-linear-gradient';

interface HeaderProps {
  rightButton?: React.FC<any>;
  leftButton?: React.FC<any>;
  title?: React.FC;
  subtitle?: React.FC;
  icon?: React.FC;
  avatar?: ImageSourcePropType;
  titleCenter?: boolean;
  gradient?: boolean;
  lastTabRouteName?: string;
}

const Header: React.FC<HeaderProps> = ({
  rightButton: RightButton,
  leftButton: LeftButton,
  title: Title,
  icon: Icon,
  avatar,
  subtitle: Subtitle,
  titleCenter,
  gradient,
  lastTabRouteName,
}) => {
  const navigation = useNavigation<any>();

  const handleRightButtonPress = () => {
    if (lastTabRouteName) {
      navigation.navigate(lastTabRouteName);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.innerContainer}>
        <View style={styles.left}>
          {Icon && <Icon />}
          {LeftButton && <LeftButton onPress={navigation.goBack} />}
          {LeftButton && <Spacer distance={'h5'} />}
          <View style={styles.titleAndAvatarContainer}>
            {avatar && (
              <Image
                style={styles.avatar}
                source={require('~assets/images/avatarPlaceholder.png')}
              />
            )}
            {avatar && <Spacer distance={'h7'} />}
            <View>
              {!titleCenter && Title && <Title />}
              {!titleCenter && Subtitle && <Subtitle />}
            </View>
          </View>
        </View>
        {titleCenter && Title && <Title />}
        <View style={styles.right}>
          {RightButton && <RightButton onPress={handleRightButtonPress} />}
        </View>
      </View>
      {avatar && <View style={styles.bottomBorder} />}
      {gradient && (
        <LinearGradient
          pointerEvents={'none'}
          colors={['rgba(255, 255, 255, 0)', colors.white]}
          start={{ x: 0, y: 1 }}
          end={{ x: 0, y: 0 }}
          style={styles.gradient}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: Platform.OS === 'ios' ? normalizeSize(100) : normalizeSize(80),
    paddingHorizontal: normalizeSize(30),
    backgroundColor: colors.white,
  },
  innerContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  withAvatar: {
    paddingBottom: normalizeSize(20),
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  right: {
    height: normalizeSize(45),
    justifyContent: 'center',
  },
  titleAndAvatarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: { width: normalizeSize(45), height: normalizeSize(45) },
  bottomBorder: {
    height: 1,
    backgroundColor: colors.bluishWhiteDark,
    width: '85%',
    alignSelf: 'center',
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: Platform.OS === 'ios' ? normalizeSize(100) : normalizeSize(80),
    height: normalizeSize(50),
    zIndex: 1,
  },
});

export default Header;
