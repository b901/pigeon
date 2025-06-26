import React, { useState, useCallback, useLayoutEffect, useMemo } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import CustomText from '~components/CustomText';
import Spacer from '~components/Spacer';
import SearchCard from '~components/SearchCard';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { FlashList, ListRenderItemInfo } from '@shopify/flash-list';
import { useTranslation } from '~providers/LanguageSwitchProvider';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { LocalSearchHeader } from '~containers/navigation/components/headers';
import { useChatsAndGroups } from '~providers/ChatsAndGroupsProvider';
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

interface Message {
  _id: string;
  chatId: string;
  didCommMessage: {
    body: {
      textMessage: string;
    };
    created_time: number;
  };
}

interface FilteredItem {
  id: string;
  chatId: string;
  displayName: string;
  avatar?: string;
  message?: string;
  createdTime?: number;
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
  const navigation = useNavigation<NavigationProp<any>>();
  const [searchValue, setSearchValue] = useState<string>('');
  const [buttonSelected, setButtonSelected] = useState<number>(0);
  const { t } = useTranslation();
  const { chats } = useChatsAndGroups();

  // const messages = realm
  //   .objects<Message>(REALM_SCHEMA_NAMES.MESSAGE)
  //   .sorted('didCommMessage.created_time', true);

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

  const filteredItems: FilteredItem[] = useMemo(() => {
    if (!searchValue) {
      return [];
    }

    if (buttonSelected === 0) {
      // return chats
      //   .filter((chat: any) => chat?.isValid())
      //   .map((chat: Chat) => {
      //     try {
      //       const memberId = chat.members[0];
      //       const contact = realm.objectForPrimaryKey<Contact>(
      //         REALM_SCHEMA_NAMES.CONTACT,
      //         memberId,
      //       );
      //
      //       if (!contact?.isValid()) {
      //         return null;
      //       }
      //
      //       return {
      //         id: chat._id,
      //         chatId: chat._id,
      //         displayName: contact?.displayName || '',
      //         avatar: contact?.avatar,
      //       };
      //     } catch {
      //       return null;
      //     }
      //   })
      //   .filter(
      //     (item): item is NonNullable<typeof item> =>
      //       !!item &&
      //       item.displayName.toLowerCase().includes(searchValue.toLowerCase()),
      //   );
    } else {
      // return messages
      //   .filtered('didCommMessage.body.textMessage CONTAINS[c] $0', searchValue)
      //   .filter(message => message?.isValid())
      //   .map((message: Message) => {
      //     try {
      //       const chat = chats.find(
      //         (c: any) => c?.isValid() && c._id === message.chatId,
      //       );
      //       if (!chat) {
      //         return null;
      //       }
      //
      //       const contact = realm.objectForPrimaryKey<Contact>(
      //         REALM_SCHEMA_NAMES.CONTACT,
      //         chat.members[0],
      //       );
      //
      //       if (!contact?.isValid()) {
      //         return null;
      //       }
      //
      //       return {
      //         id: message._id,
      //         chatId: message.chatId,
      //         displayName: contact?.displayName || '',
      //         avatar: contact?.avatar,
      //         message: message.didCommMessage.body.textMessage,
      //         createdTime: message.didCommMessage.created_time,
      //       };
      //     } catch {
      //       return null;
      //     }
      //   })
      //   .filter((item): item is NonNullable<typeof item> => !!item);
    }
  }, [buttonSelected, searchValue]);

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
    ({ item }: ListRenderItemInfo<FilteredItem>) => {
      const handleNavigateToChat = () => {
        navigation.navigate(SCREENS.CHAT, { chatId: item.chatId });
      };

      return (
        <SearchCard
          data={{
            id: item.id,
            displayName: item.displayName,
            avatar: item.avatar || null,
            message: item.message,
            createdTime: item.createdTime,
          }}
          onPress={handleNavigateToChat}
          searchedSubstring={searchValue}
        />
      );
    },
    [navigation, searchValue],
  );

  return (
    <View style={styles.container}>
      {renderSelectionButtons()}
      <Spacer distance={'h5'} vertical />
      <FlashList
        numColumns={1}
        estimatedItemSize={normalizeSize(55)}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
        data={filteredItems}
        renderItem={renderItem}
        keyExtractor={(item: FilteredItem) => item.id}
      />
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
    backgroundColor: colors.bluishWhiteLight,
  },
  contentContainer: {
    paddingHorizontal: normalizeSize(30),
    paddingBottom: normalizeSize(20),
  },
});

export default SearchView;
