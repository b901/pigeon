import React, {
  useLayoutEffect,
  useCallback,
  useState,
  useMemo,
  useEffect,
} from 'react';
import { StyleSheet } from 'react-native';
import normalizeSize from '~utils/normalizeSize';
import SearchContactsItem from '~components/SearchContactsItem';
import { FlashList } from '@shopify/flash-list';
import { useContacts } from '~providers/ContactsProvider';
import Button from '~components/Button';
import { distances } from '~constants/distances';
import SendCaption from '~components/SendCaption';
import { useShareMenu } from '~providers/ShareMenuProvider';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import { LocalSearchHeader } from '~containers/navigation/components/headers';
import { useRealm } from '@realm/react';
import { generateNewUUID } from '~utils/cryptographyHelpers';
import { REALM_SCHEMA_NAMES } from '~constants/keys';
import SCREENS from '~constants/screens';

type Contact = {
  _id: string;
  displayName: string;
  avatar?: string;
};

type ContactsListProps = {
  showSendCaption?: boolean;
  HeaderTitle?: () => React.JSX.Element;
};

const ContactsList = ({
  showSendCaption = false,
  HeaderTitle,
}: ContactsListProps) => {
  const realm = useRealm();
  const { contacts } = useContacts();
  const isFocused = useIsFocused();
  const [sendingMessagesLoading, setSendingMessagesLoading] = useState(false);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const navigation = useNavigation<any>();
  const parentNavigation = navigation.getParent();
  const { handleReset } = useShareMenu();
  const [searchValue, setSearchValue] = useState('');

  const handleSearch = useCallback((value: string) => {
    setSearchValue(value);
  }, []);

  const resetSearch = useCallback(() => {
    setSearchValue('');
  }, []);

  const filteredContacts = useMemo(() => {
    if (!searchValue) {
      return contacts;
    }
    return contacts.filter((contact: Contact) =>
      contact.displayName.toLowerCase().includes(searchValue.toLowerCase()),
    );
  }, [contacts, searchValue]);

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
  }, [handleReset, searchValue, resetSearch, handleSearch, HeaderTitle]);

  useEffect(() => {
    if (isFocused) {
      setSelectedContact(null);
    }
  }, [isFocused]);

  useLayoutEffect(() => {
    if (parentNavigation) {
      parentNavigation.setOptions({
        header: memoizedHeader,
      });
    } else {
      navigation.setOptions({
        header: memoizedHeader,
      });
    }
  }, [parentNavigation, navigation, memoizedHeader]);

  const handleSelectItem = useCallback((contact: Contact) => {
    setSelectedContact(prevSelectedContact =>
      prevSelectedContact && prevSelectedContact._id === contact._id
        ? null
        : contact,
    );
  }, []);

  const renderItem = useCallback(
    ({ item }: { item: Contact }) => {
      const isSelectedContact =
        (selectedContact && selectedContact._id === item._id) || undefined;

      const selectItem = () => handleSelectItem(item);

      return (
        <SearchContactsItem
          loading={sendingMessagesLoading}
          data={item}
          onPress={selectItem}
          searchedSubstring={searchValue}
          isSelected={isSelectedContact}
        />
      );
    },
    [handleSelectItem, selectedContact, sendingMessagesLoading, searchValue],
  );

  const startNewChat = useCallback(() => {
    if (selectedContact) {
      const existingChat = realm
        .objects(REALM_SCHEMA_NAMES.CHAT)
        .filtered(`ANY members == '${selectedContact?._id}'`);

      if (existingChat.length > 0) {
        navigation.navigate(SCREENS.CHAT, {
          chatId: existingChat[0]._id,
        });
        return;
      } else {
        const newChat = {
          _id: generateNewUUID(),
          members: [selectedContact._id],
          isNew: false,
          isMuted: false,
          isHidden: false,
          isPinned: false,
          isMarkedAsUnread: false,
        };

        const writtenNewChat = realm.write(() => {
          return realm.create(REALM_SCHEMA_NAMES.CHAT, newChat);
        });

        if (writtenNewChat) {
          navigation.navigate(SCREENS.CHAT, {
            chatId: newChat._id,
          });
        }
      }
    }
  }, [selectedContact, realm, navigation]);

  return (
    <>
      <FlashList
        numColumns={3}
        estimatedItemSize={normalizeSize(139)}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
        data={filteredContacts}
        renderItem={renderItem}
        extraData={selectedContact}
      />
      {!showSendCaption && selectedContact && (
        <Button
          overlay
          label="Start chat"
          onPress={startNewChat}
          style={styles.button}
        />
      )}
      {showSendCaption && selectedContact && (
        <SendCaption
          setSendingMessagesLoading={setSendingMessagesLoading}
          setSelectedContact={setSelectedContact}
          selectedContact={selectedContact}
          sendingMessagesLoading={sendingMessagesLoading}
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    paddingHorizontal: normalizeSize(30),
    paddingTop: normalizeSize(15),
  },
  button: {
    position: 'absolute',
    bottom: distances.h1 - distances.h5,
    alignSelf: 'center',
  },
});

export default ContactsList;
