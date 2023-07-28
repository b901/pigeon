import React from 'react';
import {
  View,
  StyleSheet,
  Platform,
  Image,
  ImageSourcePropType,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Animated from 'react-native-reanimated';
import LinearGradient from 'react-native-linear-gradient';
import Spacer from '~components/Spacer';
import { headerHeight } from '~constants/sizes';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { useTabNavigationHistory } from '~providers/TabNavigatorHistoryProvider';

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
  screenToNavigate?: string;
  hasSearch?: boolean;
  animatedHeaderStyles?: any;
  searchBar?: any;
  onRightButtonPress?: () => void;
  shouldOpenSearch?: boolean;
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
  screenToNavigate,
  animatedHeaderStyles,
  searchBar: SearchBar,
  onRightButtonPress,
  shouldOpenSearch,
}) => {
  const navigation = useNavigation<any>();
  const [lastTabRouteName] = useTabNavigationHistory();

  const handleRightButtonPress = () => {
    if (lastTabRouteName && !screenToNavigate) {
      navigation.navigate(lastTabRouteName);
    } else if (screenToNavigate && screenToNavigate !== 'back') {
      navigation.navigate(screenToNavigate);
    } else if (screenToNavigate === 'back') {
      navigation.goBack();
    }
  };

  return (
    <Animated.View
      style={[
        styles.container,
        animatedHeaderStyles || undefined,
        !titleCenter &&
          Title &&
          Subtitle &&
          !avatar &&
          styles.titleWithSubtitle,
      ]}>
      <View style={styles.innerContainer}>
        <View style={styles.left}>
          {Icon && <Icon />}
          {LeftButton && <LeftButton onPress={navigation.goBack} />}
          {LeftButton && <Spacer distance={'h5'} />}
          {!shouldOpenSearch && (
            <View style={styles.titleAndAvatarContainer}>
              {avatar && (
                <Image
                  style={styles.avatar}
                  source={require('~assets/images/avatarPlaceholder.png')}
                />
              )}
              {avatar && <Spacer distance={'h7'} />}
              <View>
                {/*{!avatar && Subtitle && <Spacer distance={'h4'} vertical />}*/}
                {!titleCenter && Title && <Title />}
                {!titleCenter && Subtitle && <Subtitle />}
              </View>
            </View>
          )}
        </View>
        {titleCenter && <View style={styles.center}>{Title && <Title />}</View>}
        {!shouldOpenSearch && (
          <View style={styles.right}>
            {RightButton && (
              <RightButton
                onPress={onRightButtonPress || handleRightButtonPress}
              />
            )}
          </View>
        )}
        {shouldOpenSearch && SearchBar && <SearchBar />}
      </View>
      {avatar && <View style={styles.bottomBorder} />}
      {/*{gradient && (*/}
      {/*  <LinearGradient*/}
      {/*    pointerEvents={'none'}*/}
      {/*    colors={['rgba(255, 255, 255, 0)', colors.white]}*/}
      {/*    start={{ x: 0, y: 1 }}*/}
      {/*    end={{ x: 0, y: 0 }}*/}
      {/*    style={styles.gradient}*/}
      {/*  />*/}
      {/*)}*/}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: headerHeight,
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
  center: {
    width: '100%',
    alignItems: 'center',
    paddingRight: normalizeSize(30 + 20),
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
  rightCenter: {
    width: normalizeSize(30),
  },
  titleWithSubtitle: {
    height: headerHeight + normalizeSize(30),
  },
});

export default Header;
