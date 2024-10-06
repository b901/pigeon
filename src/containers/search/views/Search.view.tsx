import React, { useState, useCallback, useLayoutEffect, useMemo } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import CustomText from '~components/CustomText';
import Spacer from '~components/Spacer';
import SearchChatsCard from '~components/SearchChatCard';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { FlashList, ListRenderItemInfo } from '@shopify/flash-list';
import { useTranslation } from '~providers/LanguageSwitchProvider';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { LocalSearchHeader } from '~containers/navigation/components/headers';
import { useChatsAndGroups } from '~providers/ChatsAndGroupsProvider';
import { useRealm } from '@realm/react';
import { REALM_SCHEMA_NAMES } from '~constants/keys';
import SCREENS from '~constants/screens';

interface Chat {
  _id: string;
  members: string[];
}

interface Contact {
  _id: string;
  displayName?: string;
  avatar?: string;
}

interface FilteredChat {
  chat: Chat;
  contact?: Contact;
}

const HeaderTitle: React.FC = () => (
  <CustomText
    text={'Search'}
    variant={'h4'}
    color={colors.black}
    weight={'medium'}
  />
);

const SearchView: React.FC = () => {
  useChangeAndroidNavBarColor();
  const realm = useRealm();
  const navigation = useNavigation<NavigationProp<any>>();
  const [searchValue, setSearchValue] = useState<string>('');
  const [buttonSelected, setButtonSelected] = useState<number>(0);
  const { t } = useTranslation();
  const { chats } = useChatsAndGroups();

  const handleSearch = useCallback((value: string) => {
    setSearchValue(value);
  }, []);

  const resetSearch = useCallback(() => {
    setSearchValue('');
  }, []);

  const memoizedHeader = useCallback(
    () => (
      <LocalSearchHeader
        title={HeaderTitle}
        handleSearch={handleSearch}
        searchValue={searchValue}
        additionalLeftButtonHandler={resetSearch}
        inputSearchLeftButtonHandler={resetSearch}
      />
    ),
    [handleSearch, searchValue, resetSearch],
  );

  useLayoutEffect(() => {
    navigation.setOptions({
      header: memoizedHeader,
    });
  }, [memoizedHeader, navigation]);

  const filteredChats: FilteredChat[] = useMemo(() => {
    if (buttonSelected !== 0 || !searchValue) {
      return [];
    }

    return chats
      .map((chat: Chat) => {
        const memberId = chat.members[0];
        const contact = realm.objectForPrimaryKey<Contact>(
          REALM_SCHEMA_NAMES.CONTACT,
          memberId,
        );
        return { chat, contact };
      })
      .filter((item: FilteredChat) => {
        const { contact } = item;
        return contact?.displayName
          ?.toLowerCase()
          .includes(searchValue.toLowerCase());
      });
  }, [searchValue, chats, realm, buttonSelected]);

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
  }, [buttonSelected, t]);

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<FilteredChat>) => {
      const handleNavigateToChat = () => {
        navigation.navigate(SCREENS.CHAT, { chatId: item.chat._id });
      };

      return (
        <SearchChatsCard
          data={{
            id: item.chat._id,
            displayName: item.contact?.displayName || '',
            avatar: item.contact?.avatar || null,
          }}
          onPress={handleNavigateToChat}
          searchedSubstring={searchValue}
        />
      );
    },
    [navigation, searchValue],
  );

  const renderContent = useCallback(() => {
    if (buttonSelected === 0) {
      return (
        <FlashList
          numColumns={1}
          estimatedItemSize={normalizeSize(55)}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.contentContainer}
          data={filteredChats}
          renderItem={renderItem}
          keyExtractor={(item: FilteredChat) => item.chat._id}
        />
      );
    } else if (buttonSelected === 1) {
      return (
        <View style={styles.placeholderContainer}>
          <CustomText
            text={t('search.messagesComingSoon')}
            variant="h5"
            color={colors.darkGray}
            weight="regular"
          />
        </View>
      );
    }
    return null;
  }, [filteredChats, buttonSelected, t, renderItem]);

  return (
    <View style={styles.container}>
      {renderSelectionButtons()}
      <Spacer distance={'h5'} vertical />
      {renderContent()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    paddingTop: normalizeSize(10),
  },
  selectionButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: normalizeSize(30),
  },
  selectionButton: {
    width: normalizeSize(150),
    height: normalizeSize(40),
    borderRadius: normalizeSize(20),
    backgroundColor: colors.bluishWhiteLight,
    borderColor: colors.bluishWhiteDark,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonSelected: {
    borderColor: colors.primaryBlue,
    backgroundColor: colors.bluishWhiteLight, // Retain background color
  },
  contentContainer: {
    paddingHorizontal: normalizeSize(30),
    paddingBottom: normalizeSize(20),
  },
  placeholderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: normalizeSize(30),
  },
});

export default SearchView;
