import React, { useLayoutEffect, useEffect, useState } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import GroupChatCard from '~components/GroupChatCard';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { HomeHeader } from '~containers/navigation/components/headers';
import { useNavigation } from '@react-navigation/native';
import { generatePeerDID } from '~utils/cryptographyHelpers';
import { useWallet } from '~providers/WalletProvider';
import SearchInput from '~components/SearchInput';
import SearchView from '~components/SearchView';

const DATA = [1, 2, 3];

const HomeView = () => {
  useChangeAndroidNavBarColor();
  const [shouldOpenSearch, setShouldOpenSearch] = useState(false);
  const navigation = useNavigation<any>();
  const { walletRead, walletWrite } = useWallet();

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

  useEffect(() => {
    generatePeerDID({ walletRead, walletWrite });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useLayoutEffect(() => {
    const Header = () => (
      <HomeHeader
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
      return <SearchView />;
    }

    return (
      <FlashList
        estimatedItemSize={388}
        numColumns={1}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        data={DATA}
        renderItem={({ index }) => (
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

export default HomeView;
