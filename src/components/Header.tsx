import React from 'react';
import { View, StyleSheet, Platform, ImageSourcePropType } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Animated from 'react-native-reanimated';
import LinearGradient from 'react-native-linear-gradient';
import Spacer from '~components/Spacer';
import { headerHeight } from '~constants/sizes';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { useTabNavigationHistory } from '~providers/TabNavigatorHistoryProvider';
import SearchInput from '~components/SearchInput';
import SCREENS from '~constants/screens';
import Avatar from '~components/Avatar';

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
  onRightButtonPress?: () => void;
  firstName?: string;
  lastName?: string;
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
  onRightButtonPress,
  hasSearch,
  firstName,
  lastName,
}) => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const [lastTabRouteName] = useTabNavigationHistory();

  const isOnNewChatScreen = route.name === SCREENS.CONTACTS_TAB_NAVIGATOR;

  const handleRightButtonPress = () => {
    if (isOnNewChatScreen) {
      navigation.jumpTo(SCREENS.CONTACTS_TAB_NAVIGATOR, {
        screen: SCREENS.CONTACTS,
      });
      navigation.navigate(SCREENS.CONTACTS_SEARCH);
    } else {
      if (lastTabRouteName && !screenToNavigate) {
        navigation.navigate(lastTabRouteName);
      } else if (screenToNavigate && screenToNavigate !== 'back') {
        navigation.navigate(screenToNavigate);
      } else if (screenToNavigate === 'back') {
        navigation.goBack();
      }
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
          !firstName &&
          !lastName &&
          styles.titleWithSubtitle,
      ]}>
      <View style={styles.innerContainer}>
        <View style={styles.left}>
          {Icon && <Icon />}
          {LeftButton && <LeftButton onPress={navigation.goBack} />}
          {LeftButton && <Spacer distance={'h5'} />}
          {!hasSearch && (
            <View style={styles.titleAndAvatarContainer}>
              {(avatar || firstName || lastName) && (
                <Avatar
                  avatar={avatar}
                  firstName={firstName}
                  lastName={lastName}
                  variant={'h5'}
                />
              )}
              {(avatar || firstName || lastName) && (
                <Spacer distance={'h5.5'} />
              )}
              <View>
                {/*{!avatar && Subtitle && <Spacer distance={'h4'} vertical />}*/}
                {!titleCenter && Title && <Title />}
                {!titleCenter && Subtitle && <Subtitle />}
              </View>
            </View>
          )}
        </View>
        {titleCenter && <View style={styles.center}>{Title && <Title />}</View>}
        {!hasSearch && (
          <View style={styles.right}>
            {RightButton && (
              <RightButton
                onPress={onRightButtonPress || handleRightButtonPress}
              />
            )}
          </View>
        )}
        {hasSearch && (
          <SearchInput
            onChangeText={() => {}}
            placeholder={'Search...'}
            value={''}
          />
        )}
      </View>
      {(avatar || firstName || lastName) && (
        <View style={styles.bottomBorder} />
      )}
      {gradient && (
        <LinearGradient
          pointerEvents={'none'}
          colors={['rgba(255, 255, 255, 0)', colors.white]}
          start={{ x: 0, y: 1 }}
          end={{ x: 0, y: 0 }}
          style={styles.gradient}
        />
      )}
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
