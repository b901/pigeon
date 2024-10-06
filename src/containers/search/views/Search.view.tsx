import React, { useState, useCallback, useLayoutEffect, useMemo } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import CustomText from '~components/CustomText';
import Spacer from '~components/Spacer';
import SearchChatsCard from '~components/SearchChatCard';
import RecentItem from '~components/RecentSearchItem';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { FlashList } from '@shopify/flash-list';
import { useTranslation } from '~providers/LanguageSwitchProvider';
import { useNavigation } from '@react-navigation/native';
import { LocalSearchHeader } from '~containers/navigation/components/headers';
import { useChatsAndGroups } from '~providers/ChatsAndGroupsProvider';
import { useRealm } from '@realm/react';
import { REALM_SCHEMA_NAMES } from '~constants/keys';

const HeaderTitle = () => {
  return (
    <CustomText
      text={'Search'}
      variant={'h4'}
      color={colors.black}
      weight={'medium'}
    />
  );
};

const SearchView = () => {
  useChangeAndroidNavBarColor();
  const realm = useRealm();
  const navigation = useNavigation();
  const [searchValue, setSearchValue] = useState('');
  const [buttonSelected, setButtonSelected] = useState(0);
  const { t } = useTranslation();
  const { chats, chatMessages } = useChatsAndGroups();

  const contacts = useMemo(() => {
    return realm
      .objects(REALM_SCHEMA_NAMES.CONTACT)
      .filtered(`_id == "${chats.members?.[0]}"`);
  }, [chats.members, realm]);

  const handleSearch = useCallback(() => {}, []);
  const resetSearch = useCallback(() => {}, []);
  const handleReset = useCallback(() => {}, []);

  const memoizedHeader = useCallback(() => {
    return (
      <LocalSearchHeader
        title={HeaderTitle}
        handleSearch={handleSearch}
        searchValue={searchValue}
        additionalLeftButtonHandler={handleReset}
        inputSearchLeftButtonHandler={resetSearch}
      />
    );
  }, [handleReset, searchValue, resetSearch, handleSearch]);

  useLayoutEffect(() => {
    navigation.setOptions({
      header: memoizedHeader,
    });
  }, [memoizedHeader, navigation]);

  const renderSelectionButtons = useCallback(() => {
    return (
      <View style={styles.selectionButtonsContainer}>
        <Pressable
          style={[
            styles.selectionButton,
            buttonSelected === 0 && styles.buttonSelected,
          ]}
          onPress={() => setButtonSelected(0)}>
          <CustomText
            variant={'h6'}
            color={buttonSelected === 0 ? colors.primaryBlue : colors.darkGray}
            weight={'regular'}
            text={t('search.chats')}
          />
        </Pressable>
        <Pressable
          style={[
            styles.selectionButton,
            buttonSelected === 1 && styles.buttonSelected,
          ]}
          onPress={() => setButtonSelected(1)}>
          <CustomText
            variant={'h6'}
            color={buttonSelected === 1 ? colors.primaryBlue : colors.darkGray}
            weight={'regular'}
            text={t('search.messages')}
          />
        </Pressable>
      </View>
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [buttonSelected]);

  const renderRecentSearches = useCallback(() => {
    return (
      <View style={styles.container}>
        <CustomText
          variant={'h5.5'}
          text={t('search.recent')}
          weight={'regular'}
          color={colors.darkGray}
          customStyle={styles.recentText}
        />
        <Spacer distance={'h6'} vertical />
        {/* <FlashList
          estimatedItemSize={normalizeSize(55)}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.contentContainer}
          data={[...PROFILE.contacts]}
          renderItem={({ item }) => (
            <RecentItem data={item} onPress={() => {}} />
          )}
        /> */}
        {renderSelectionButtons()}
        <Spacer distance={'h5'} vertical />
        {/* <FlashList
          numColumns={1}
          estimatedItemSize={normalizeSize(55)}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.contentContainer}
          data={[...PROFILE.contacts]}
          renderItem={({ item }) => (
            <SearchChatsCard
              data={item}
              onPress={() => {}}
              searchedSubstring={'Sar'}
            />
          )}
        /> */}
      </View>
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [renderSelectionButtons]);

  return <View style={styles.container}>{renderRecentSearches()}</View>;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  recentListContainer: {
    paddingBottom: normalizeSize(10),
  },
  selectionButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: normalizeSize(30),
  },
  selectionButton: {
    width: normalizeSize(150),
    height: normalizeSize(40),
    borderRadius: normalizeSize(40 / 2),
    backgroundColor: colors.bluishWhiteLight,
    borderColor: colors.bluishWhiteDark,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonSelected: {
    borderColor: colors.primaryBlue,
  },
  recentText: {
    paddingHorizontal: normalizeSize(30),
  },
  contentContainer: {
    paddingHorizontal: normalizeSize(30),
    paddingBottom: normalizeSize(20),
  },
});

export default SearchView;
