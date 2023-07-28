import React, { useLayoutEffect, useState } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import GroupChatCard from '~components/GroupChatCard';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { useNavigation } from '@react-navigation/native';
import { GroupsHeader } from '~containers/navigation/components/headers';
import SearchInput from '~components/SearchInput';
import ChatListEmptyComponent from '~components/ChatListEmptyComponent';

const DATA = [1, 2, 3, 4, 6, 7, 8, 9, 10, 11];

const GroupsView = () => {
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
      <GroupsHeader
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
        estimatedItemSize={388}
        numColumns={1}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        data={DATA}
        renderItem={({ item, index }) => (
          <GroupChatCard isLast={index === DATA.length - 1} />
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

export default GroupsView;
