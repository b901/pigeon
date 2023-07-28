import React, { useLayoutEffect, useState } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import ChatListEmptyComponent from '~components/ChatListEmptyComponent';
import ChatCard from '~components/ChatCard';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { FlashList } from '@shopify/flash-list';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { useNavigation } from '@react-navigation/native';
import { ChatsHeader } from '~containers/navigation/components/headers';
import SearchInput from '~components/SearchInput';

const DATA = [1, 2, 3, 4, 6, 7, 8, 9, 10, 11];

const ChatsView = () => {
  useChangeAndroidNavBarColor();
  const [shouldOpenSearch, setShouldOpenSearch] = useState(false);
  const navigation = useNavigation<any>();

  const onButtonPress = () => {
    setShouldOpenSearch(true);
  };

  const closeSearch = () => {
    setShouldOpenSearch(false);
  };

  const SearchBar = () => (
    <SearchInput
      onBackPress={closeSearch}
      onChangeText={() => {}}
      placeholder={'Search...'}
      value={''}
    />
  );

  useLayoutEffect(() => {
    const Header = () => (
      <ChatsHeader
        searchBar={SearchBar}
        onRightButtonPress={onButtonPress}
        shouldOpenSearch={shouldOpenSearch}
      />
    );

    navigation.setOptions({
      header: Header,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigation, shouldOpenSearch]);

  const renderListOrSearchView = () => {
    if (shouldOpenSearch) {
      return <View />;
    }

    return (
      <FlashList
        ListEmptyComponent={ChatListEmptyComponent}
        numColumns={1}
        estimatedItemSize={388}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
        data={DATA}
        renderItem={({ item, index }) => (
          <ChatCard key={index} isLast={index === DATA.length - 1} />
        )}
        keyExtractor={(item, index) => index.toString()}
      />
    );
  };

  return <View style={styles.container}>{renderListOrSearchView()}</View>;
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
