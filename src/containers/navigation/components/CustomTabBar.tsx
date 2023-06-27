import React, { useEffect, useState } from 'react';
import {
  Platform,
  StyleSheet,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import useGoBackHandler from '~hooks/useGoBackHandler';
import Spacer from '~components/Spacer';
import CustomText from '~components/CustomText';
import RoundTabNavigationButton from '~components/RoundTabNavigationButton';
import SCREENS from '~constants/screens';
import normalizeSize from '~utils/normalizeSize';
import { colors } from '~constants/colors';
import {
  ChatBlurred,
  ChatFocused,
  ChatPlus,
  GroupsBlurred,
  GroupsFocused,
  HomeBlurred,
  HomeFocused,
  ProfileBlurred,
  ProfileFocused,
  WhiteClose,
} from '~assets/icons';
import LinearGradient from 'react-native-linear-gradient';
import { useTabNavigationHistory } from '~providers/TabNavigatorHistoryProvider';

interface ICustomTabBarProps extends BottomTabBarProps {
  lastTabRouteName: string;
}

const tabBarOptions = ({ route }: { route: { name: string } }) => {
  const isHome = route.name === SCREENS.HOME;
  const isChats = route.name === SCREENS.CHATS;
  const isGroups = route.name === SCREENS.GROUPS;

  return {
    tabBarIcon: ({ focused }: { focused: boolean }) => {
      if (isHome) {
        if (focused) {
          return <HomeFocused />;
        } else {
          return <HomeBlurred />;
        }
      } else if (isChats) {
        if (focused) {
          return <ChatFocused />;
        } else {
          return <ChatBlurred />;
        }
      } else if (isGroups) {
        if (focused) {
          return <GroupsFocused />;
        } else {
          return <GroupsBlurred />;
        }
      } else {
        if (focused) {
          return <ProfileFocused />;
        } else {
          return <ProfileBlurred />;
        }
      }
    },
  };
};

const CustomTabBar: React.FC<ICustomTabBarProps> = ({
  state,
  descriptors,
  navigation,
}: // lastTabRouteName,
ICustomTabBarProps) => {
  const [onScanQRCodeScreen, setOnScanQRCodeScreen] = useState(false);
  const [lastTabRouteName] = useTabNavigationHistory();

  const handleBackButton = () => {
    if (onScanQRCodeScreen) {
      navigation.navigate(lastTabRouteName);
      return true;
    }
    return false; // this allows the default back button behavior in other cases
  };

  useGoBackHandler(handleBackButton, []);

  useEffect(() => {
    setOnScanQRCodeScreen(
      state.routes[state.index]?.name === SCREENS.QR_CODE_STACK_NAVIGATOR,
    );
  }, [state.routes, state.index]);

  const handlePress = () => {
    if (onScanQRCodeScreen) {
      navigation.navigate(lastTabRouteName);
      setOnScanQRCodeScreen(false);
    } else {
      navigation.navigate(SCREENS.QR_CODE_STACK_NAVIGATOR);
    }
  };

  return (
    <View style={styles().container}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        const isChats = route.name === SCREENS.CHATS;
        const isGroups = route.name === SCREENS.GROUPS;

        if (route.name === SCREENS.QR_CODE_STACK_NAVIGATOR) {
          return (
            <RoundTabNavigationButton
              key={route.name}
              icon={onScanQRCodeScreen ? WhiteClose : ChatPlus}
              onPress={handlePress}
            />
          );
        }

        return (
          <TouchableWithoutFeedback
            key={route.name}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            onPress={onPress}>
            <View style={styles(isChats, isGroups).buttonInnerContainer}>
              {tabBarOptions({ route }).tabBarIcon({ focused: isFocused })}
              <Spacer distance={'h7'} vertical />
              <CustomText
                variant={'h8'}
                text={route.name}
                weight={'regular'}
                color={isFocused ? colors.primaryBlue : colors.darkBlueGray}
              />
              <View>{isFocused && <View style={styles().dot} />}</View>
            </View>
          </TouchableWithoutFeedback>
        );
      })}
      <LinearGradient
        pointerEvents={'none'}
        colors={['rgba(255, 255, 255, 0)', colors.white]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles().gradient}
      />
    </View>
  );
};

const styles = (isChats = false, isGroups = false) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      backgroundColor: colors.darkestBlue,
      height: Platform.OS === 'ios' ? normalizeSize(100) : normalizeSize(80),
      alignItems: 'center',
    },
    buttonInnerContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: isChats ? normalizeSize(40) : undefined,
      marginLeft: isGroups ? normalizeSize(40) : undefined,
    },
    dot: {
      position: 'absolute',
      width: normalizeSize(4),
      height: normalizeSize(4),
      borderRadius: normalizeSize(4 / 2),
      backgroundColor: colors.primaryBlue,
      marginTop: normalizeSize(1),
    },
    gradient: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: Platform.OS === 'ios' ? normalizeSize(100) : normalizeSize(80),
      height: normalizeSize(50),
      zIndex: 1,
    },
  });

export default CustomTabBar;
