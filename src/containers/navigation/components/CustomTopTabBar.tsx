import React, { useEffect } from 'react';
import { View, StyleSheet, TouchableWithoutFeedback } from 'react-native';
import { MaterialTopTabBarProps } from '@react-navigation/material-top-tabs';
import CustomText from '~components/CustomText';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { useTabNavigationHistory } from '~providers/TabNavigatorHistoryProvider';

const CustomTopTabBar: React.FC<MaterialTopTabBarProps> = ({
  state,
  descriptors,
  navigation,
}) => {
  const { setCurrentTopTabRouteName } = useTabNavigationHistory();

  useEffect(() => {
    const focusedRoute = state.routes[state.index];
    const { options } = descriptors[focusedRoute.key];
    const label =
      options.tabBarLabel !== undefined
        ? options.tabBarLabel
        : options.title !== undefined
        ? options.title
        : focusedRoute.name;

    setCurrentTopTabRouteName(label as string);
  }, [state.index, state.routes, descriptors, setCurrentTopTabRouteName]);

  return (
    <View style={styles.container}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate({ name: route.name, merge: true });
          }
        };

        const isLast = index === state.routes.length - 1;

        return (
          <TouchableWithoutFeedback
            key={route.name}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            onPress={onPress}>
            <View
              style={[
                isFocused ? styles.tabFocused : styles.tab,
                isLast && styles.tabLast,
              ]}>
              <CustomText
                text={label as string}
                color={isFocused ? colors.white : colors.shadowBlue}
                weight={'medium'}
                variant={'h6'}
              />
            </View>
          </TouchableWithoutFeedback>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    justifyContent: 'space-evenly',
    paddingHorizontal: normalizeSize(30),
    paddingBottom: normalizeSize(15),
  },
  tab: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 50,
    paddingVertical: normalizeSize(5),
    backgroundColor: colors.bluishWhiteLight,
    borderWidth: 1,
    borderColor: colors.bluishWhiteDark,
    marginRight: normalizeSize(10),
  },
  tabFocused: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 50,
    paddingVertical: normalizeSize(15),
    backgroundColor: colors.primaryBlue,
    shadowColor: colors.primaryBlue,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    elevation: 10,
    marginRight: normalizeSize(10),
  },
  tabLast: {
    marginRight: 0,
  },
});

export default CustomTopTabBar;
