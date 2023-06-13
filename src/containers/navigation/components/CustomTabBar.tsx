import SCREENS from '~constants/screens';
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
} from '~assets/icons';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { TouchableWithoutFeedback, View } from 'react-native';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import Spacer from '~components/Spacer';
import CustomText from '~components/CustomText';
import RoundTabNavigationButton from '~components/RoundTabNavigationButton';
import * as React from 'react';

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

const CustomTabBar = ({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) => {
  return (
    <View
      style={{
        flexDirection: 'row',
        backgroundColor: colors.darkestBlue,
        height: normalizeSize(80),
        alignItems: 'center',
      }}>
      {state.routes.map((route, index) => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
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

        return (
          <TouchableWithoutFeedback
            key={index}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            onPress={onPress}>
            <View
              style={{
                flex: 1,
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: isChats ? normalizeSize(40) : undefined,
                marginLeft: isGroups ? normalizeSize(40) : undefined,
              }}>
              {tabBarOptions({ route }).tabBarIcon({ focused: isFocused })}
              <Spacer distance={'h7'} vertical />
              <CustomText
                variant={'h7'}
                text={route.name}
                weight={'regular'}
                color={isFocused ? colors.primaryBlue : colors.darkBlueGray}
              />
              {isFocused && (
                <View
                  style={{
                    width: 4,
                    height: 4,
                    borderRadius: 4 / 2,
                    backgroundColor: colors.primaryBlue,
                    marginTop: 1,
                  }}
                />
              )}
            </View>
          </TouchableWithoutFeedback>
        );
      })}
      <RoundTabNavigationButton icon={ChatPlus} />
    </View>
  );
};

export default CustomTabBar;
