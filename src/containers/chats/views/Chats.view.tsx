import React, { useLayoutEffect } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import ChatListEmptyComponent from '~components/ChatListEmptyComponent';
import ChatCard from '~components/ChatCard';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { FlashList } from '@shopify/flash-list';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import Animated, {
  runOnJS,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import SearchInputChats from '~components/SearchInputChats';
import { ChatsHeader } from '~containers/navigation/components/headers';
import { headerHeight, inputFieldHeight } from '~constants/sizes';
import { useAnimationChatsParams } from '~providers/AnimationParamsChatsProvider';

const AnimatedFlashList = Animated.createAnimatedComponent(FlashList);

const DATA = [1, 2, 3, 4, 6, 7, 8, 9, 10, 11];

const SCROLL_THRESHOLD = 50;

const SearchInput = () => (
  <SearchInputChats placeholder={'Search something...'} />
);

const ChatsView = () => {
  useChangeAndroidNavBarColor();
  const navigation = useNavigation<any>();
  const { isScrolledUp, setScrolledUp } = useAnimationChatsParams();
  const scrollY = useSharedValue(0);
  const lastScrollY = useSharedValue(0);

  const animatedHeaderStyles = useAnimatedStyle(() => {
    return {
      height: withTiming(
        isScrolledUp ? headerHeight : headerHeight + inputFieldHeight,
      ),
    };
  });

  useLayoutEffect(() => {
    const Header = () => (
      <ChatsHeader
        searchBar={SearchInput}
        animatedHeaderStyles={animatedHeaderStyles}
      />
    );

    navigation.setOptions({
      header: Header,
    });
  }, [animatedHeaderStyles, navigation]);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: event => {
      const currentOffset = event.contentOffset.y;
      const diff = Math.abs(currentOffset - lastScrollY.value);

      if (diff > SCROLL_THRESHOLD) {
        const isUp = currentOffset > lastScrollY.value;
        lastScrollY.value = currentOffset;
        runOnJS(setScrolledUp)(isUp);
      }

      scrollY.value = currentOffset;
    },
  });

  return (
    <View style={styles.container}>
      <AnimatedFlashList
        ListEmptyComponent={ChatListEmptyComponent}
        numColumns={1}
        estimatedItemSize={388}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
        onScroll={scrollHandler}
        data={DATA}
        renderItem={({ item, index }) => (
          <ChatCard key={index} isLast={index === DATA.length - 1} />
        )}
        keyExtractor={(item, index) => index.toString()}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  contentContainer: {
    paddingBottom:
      Platform.OS === 'ios' ? normalizeSize(100) : normalizeSize(80),
  },
});

export default ChatsView;
