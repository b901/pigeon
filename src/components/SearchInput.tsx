import React, { ChangeEvent, useCallback, useEffect, useRef } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  Dimensions,
  Keyboard,
} from 'react-native';
import Spacer from './Spacer';
import { useNavigation, useRoute } from '@react-navigation/native';
import normalizeSize from '~utils/normalizeSize';
import { colors } from '~constants/colors';
import { fontSizes } from '~constants/fonts';
import { LeftArrow } from '~assets/icons';
import IconButton from '~components/IconButton';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
  interpolate,
  runOnJS,
} from 'react-native-reanimated';
import SCREENS from '~constants/screens';
import { useTabNavigationHistory } from '~providers/TabNavigatorHistoryProvider';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const EXPANDED_WIDTH = SCREEN_WIDTH - normalizeSize(60);

type SearchInputProps = {
  placeholder: string;
  onChangeText: (event: string | ChangeEvent<Element>) => void;
  value: string;
  maxLength?: number;
  Title?: any;
  RightButton?: any;
  leftButtonHandler?: () => void;
};

const SearchInput: React.FC<SearchInputProps> = ({
  placeholder,
  onChangeText,
  value,
  maxLength = 25,
  Title,
  RightButton,
  leftButtonHandler,
}) => {
  const inputRef = useRef<TextInput>(null);
  const navigation = useNavigation<any>();
  const route = useRoute();
  const animatedWidth = useSharedValue(0);
  const { currentTopTabRouteName } = useTabNavigationHistory();

  const animatedStyle = useAnimatedStyle(() => ({
    width: animatedWidth.value,
  }));

  const searchButtonAnimatedStyle = useAnimatedStyle(() => ({
    opacity: animatedWidth.value === 0 ? 1 : 0,
    display: animatedWidth.value === 0 ? 'flex' : 'none',
  }));

  const leftComponentsAnimatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      animatedWidth.value,
      [0, EXPANDED_WIDTH],
      [1, 0],
    );
    return {
      opacity,
      display: opacity === 0 ? 'none' : 'flex',
    };
  });

  const handleBackPress = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const focusInput = useCallback(() => {
    inputRef.current?.focus();
  }, []);

  const expandSearch = useCallback(() => {
    const isExpanding = animatedWidth.value === 0;
    animatedWidth.value = withTiming(
      isExpanding ? EXPANDED_WIDTH : 0,
      {
        duration: 200,
        easing: Easing.inOut(Easing.ease),
      },
      () => {
        if (isExpanding) {
          runOnJS(focusInput)();
        }
      },
    );
    leftButtonHandler?.();
  }, [animatedWidth, focusInput, leftButtonHandler]);

  const toggleSearch = useCallback(() => {
    const shouldFirstJumpToContacts =
      (currentTopTabRouteName === 'Share code' ||
        currentTopTabRouteName === 'Scan code') &&
      route.name !== SCREENS.SEARCH;
    const delay = currentTopTabRouteName === 'Share code' ? 200 : 400;

    if (shouldFirstJumpToContacts) {
      navigation.jumpTo(SCREENS.CONTACTS);
      setTimeout(() => {
        expandSearch();
      }, delay);
    } else {
      expandSearch();
    }
  }, [expandSearch, navigation, currentTopTabRouteName, route.name]);

  const renderLeftComponents = useCallback(() => {
    return (
      <Animated.View
        style={[styles.leftTitleContainer, leftComponentsAnimatedStyle]}>
        <IconButton icon={LeftArrow} onPress={handleBackPress} />
        <Spacer distance={'h5'} />
        {Title && <Title />}
      </Animated.View>
    );
  }, [leftComponentsAnimatedStyle, Title, handleBackPress]);

  useEffect(() => {
    if (animatedWidth.value === 0) {
      Keyboard.dismiss();
    }
  }, [animatedWidth.value]);

  return (
    <View style={styles.container}>
      {renderLeftComponents()}
      <Spacer distance={'h6'} />
      <View style={styles.rightContentContainer}>
        <Animated.View style={[styles.animatedContainer, animatedStyle]}>
          <View style={styles.inputContainer}>
            <Spacer distance={'h5'} />
            <IconButton icon={LeftArrow} onPress={toggleSearch} />
            <Spacer distance={'h7'} />
            <TextInput
              ref={inputRef}
              maxLength={maxLength}
              placeholder={placeholder}
              onChangeText={onChangeText}
              value={value}
              style={styles.textInput}
              placeholderTextColor={colors.darkGray}
            />
          </View>
        </Animated.View>
        {RightButton && (
          <Animated.View style={searchButtonAnimatedStyle}>
            <RightButton onPress={toggleSearch} />
          </Animated.View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  rightContentContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  animatedContainer: {
    position: 'absolute',
    right: 0,
    backgroundColor: colors.white,
    overflow: 'hidden',
  },
  leftTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    borderWidth: 1,
    borderRadius: normalizeSize(52 / 2),
    borderColor: colors.bluishWhiteDark,
    backgroundColor: colors.white,
  },
  textInput: {
    height: normalizeSize(38),
    flex: 1,
    paddingHorizontal: normalizeSize(10),
    fontFamily: 'Inter_400Regular',
    fontSize: fontSizes.h6,
    color: colors.darkGray,
  },
});

export default SearchInput;
