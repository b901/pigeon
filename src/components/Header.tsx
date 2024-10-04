import React, { ChangeEvent, useCallback } from 'react';
import { View, StyleSheet, ImageSourcePropType } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Spacer from '~components/Spacer';
import { headerHeight } from '~constants/sizes';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { useTabNavigationHistory } from '~providers/TabNavigatorHistoryProvider';
import SearchInput from '~components/SearchInput';
import SCREENS from '~constants/screens';
import Avatar from '~components/Avatar';
import { distances } from '~constants/distances.ts';

type HeaderProps = {
  handleSearch?: (event: string | ChangeEvent<Element>) => void;
  rightButton?: React.FC<any>;
  leftButton?: React.FC<any>;
  title?: React.FC;
  subtitle?: React.FC;
  icon?: React.FC;
  avatar?: ImageSourcePropType;
  titleCenter?: boolean;
  lastTabRouteName?: string;
  screenToNavigate?: string;
  hasSearch?: boolean;
  searchValue?: string;
  animatedHeaderStyles?: any;
  onRightButtonPress?: () => void;
  displayName?: string;
  additionalLeftButtonHandler?: () => void;
  inputSearchLeftButtonHandler?: () => void;
  customGoBackHandler?: () => void;
};

const NO_BOTTOM_BORDER_ON_HEADER_SCREENS = [
  SCREENS.WELCOME,
  SCREENS.PIN_CODE_SET_UP,
  SCREENS.BIOMETRICS,
  SCREENS.ABOUT_YOU,
  SCREENS.TERMS_AND_CONDITIONS,
  SCREENS.CONTACTS_TAB_NAVIGATOR,
  SCREENS.SEARCH,
  SCREENS.ONBOARDING_BACKUP,
  SCREENS.BACKUP_PHRASE,
  SCREENS.CONFIRM_BACKUP_PHRASE,
  SCREENS.RESTORE_BACKUP,
];

const Header: React.FC<HeaderProps> = ({
  rightButton: RightButton,
  leftButton: LeftButton,
  title: Title,
  icon: Icon,
  avatar,
  subtitle: Subtitle,
  titleCenter,
  screenToNavigate,
  onRightButtonPress,
  hasSearch,
  searchValue,
  displayName,
  handleSearch,
  additionalLeftButtonHandler,
  inputSearchLeftButtonHandler,
  customGoBackHandler,
}) => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const [lastTabRouteName] = useTabNavigationHistory();

  const isOnNewChatScreen = route.name === SCREENS.CONTACTS_TAB_NAVIGATOR;

  const hasBottomBorder = !NO_BOTTOM_BORDER_ON_HEADER_SCREENS.includes(
    route.name,
  );

  const handleRightButtonPress = useCallback(() => {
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lastTabRouteName, screenToNavigate, isOnNewChatScreen]);

  const handleLeftButtonPress = useCallback(() => {
    if (additionalLeftButtonHandler) {
      additionalLeftButtonHandler();
      navigation.goBack();
    } else {
      customGoBackHandler ? customGoBackHandler() : navigation.goBack();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [additionalLeftButtonHandler]);

  return (
    <View
      style={[
        styles.container,
        !titleCenter &&
          Title &&
          Subtitle &&
          !avatar &&
          !displayName &&
          styles.titleWithSubtitle,
        hasBottomBorder && styles.bottomBorder,
      ]}>
      <View style={styles.innerContainer}>
        <View style={styles.left}>
          {Icon && <Icon />}
          {LeftButton && <LeftButton onPress={handleLeftButtonPress} />}
          {LeftButton && <Spacer distance={'h5'} />}
          {!hasSearch && (
            <View style={styles.titleAndAvatarContainer}>
              {(avatar || displayName) && (
                <Avatar
                  avatar={avatar}
                  displayName={displayName}
                  variant={'h5'}
                />
              )}
              {(avatar || displayName) && <Spacer distance={'h5.5'} />}
              <View>
                {!titleCenter && Title && <Title />}
                {!titleCenter && Subtitle && (
                  <View style={styles.subtitleContainer}>
                    <Subtitle />
                  </View>
                )}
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
            RightButton={RightButton}
            Title={Title}
            onChangeText={handleSearch || (() => undefined)}
            placeholder={'Search...'}
            value={searchValue || ''}
            leftButtonHandler={inputSearchLeftButtonHandler}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: headerHeight,
    paddingHorizontal: distances.h4,
    backgroundColor: colors.white,
  },
  bottomBorder: {
    borderBottomColor: colors.bluishWhiteDark,
    borderBottomWidth: 1,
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
  rightCenter: {
    width: normalizeSize(30),
  },
  titleWithSubtitle: {
    height: headerHeight + normalizeSize(30),
  },
  subtitleContainer: {
    marginTop: normalizeSize(10),
  },
});

export default Header;
