import React, { useLayoutEffect, useEffect } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue,
  runOnJS,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import ChatCard from '~components/ChatCard';
import SearchInputHome from '~components/SearchInputHome';
import GroupChatCard from '~components/GroupChatCard';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { useAnimationHomeParams } from '~providers/AnimationParamsHomeProvider';
import { HomeHeader } from '~containers/navigation/components/headers';
import { useNavigation } from '@react-navigation/native';
import { headerHeight, inputFieldHeight } from '~constants/sizes';
import { useAsyncStorage } from '~hooks/useAsyncStorage';
import { KEYSTORE_SERVICE_NAMES, ASYNC_STORAGE_KEYS } from '~constants/keys';
import { generatePeerDID } from '~utils/cryptographyHelpers';
import { useWallet } from '~providers/WalletProvider';

const AnimatedFlashList = Animated.createAnimatedComponent(FlashList);

const DATA = [1, 2, 3];

const SCROLL_THRESHOLD = 50;

const SearchInput = () => (
  <SearchInputHome
    placeholder={'Search something...'}
    onBlur={() => {}}
    onChangeText={() => {}}
    value={''}
  />
);

const HomeView = () => {
  useChangeAndroidNavBarColor();
  const navigation = useNavigation<any>();
  const { walletRead, walletWrite } = useWallet();
  const { isScrolledUp, setScrolledUp } = useAnimationHomeParams();
  const scrollY = useSharedValue(0);
  const lastScrollY = useSharedValue(0);
  const { secureGetData } = useAsyncStorage();

  const animatedHeaderStyles = useAnimatedStyle(() => {
    return {
      height: withTiming(
        isScrolledUp ? headerHeight : headerHeight + inputFieldHeight,
      ),
    };
  });

  useEffect(() => {
    const asyncGetData = async () => {
      const mKey = await secureGetData(
        ASYNC_STORAGE_KEYS.MASTER_KEY,
        KEYSTORE_SERVICE_NAMES.MASTER_KEY_SERVICE,
      );
      const pin = await secureGetData(
        ASYNC_STORAGE_KEYS.PIN,
        KEYSTORE_SERVICE_NAMES.PIN_SERVICE,
      );

      console.log('pin', pin);
      console.log('mKey', mKey);
    };

    generatePeerDID({ walletRead, walletWrite });
    asyncGetData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useLayoutEffect(() => {
    const Header = () => (
      <HomeHeader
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
        estimatedItemSize={388}
        numColumns={1}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        data={DATA}
        onScroll={scrollHandler}
        renderItem={({ index }) => (
          <GroupChatCard isLast={index === DATA.length - 1} />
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

export default HomeView;
