import React, { useLayoutEffect, useCallback, useState, useMemo } from 'react';
import { StyleSheet } from 'react-native';
import normalizeSize from '~utils/normalizeSize';
import SearchContactsItem from '~components/SearchContactsItem';
import { FlashList } from '@shopify/flash-list';
import { useContacts } from '~providers/ContactsProvider';
import Button from '~components/Button';
import { distances } from '~constants/distances';
import SendCaption from '~components/SendCaption';
import { useShareMenu } from '~providers/ShareMenuProvider';
import { useNavigation } from '@react-navigation/native';
import { LocalSearchHeader } from '~containers/navigation/components/headers';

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
  const { contacts } = useContacts();
  const [sendingMessagesLoading, setSendingMessagesLoading] = useState(false);
  const [selectedContacts, setSelectedContacts] = useState<Contact[]>([]);
  const navigation = useNavigation();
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

  useLayoutEffect(() => {
    // NOTE: This is a workaround to set the header on the parent navigator because Material Top Tab Navigator doesn't support headers
    // Use parentNavigation to set the header on the parent navigator
    if (parentNavigation) {
      parentNavigation.setOptions({
        header: memoizedHeader,
      });
    } else {
      // If there's no parent, set options on the current navigator
      navigation.setOptions({
        header: memoizedHeader,
      });
    }
  }, [parentNavigation, navigation, memoizedHeader]);

  const handleSelectItem = useCallback((contact: Contact) => {
    setSelectedContacts(prevSelectedContacts => {
      const isAlreadySelected = prevSelectedContacts.some(
        selectedContact => selectedContact._id === contact._id,
      );

      if (isAlreadySelected) {
        return prevSelectedContacts.filter(
          selectedContact => selectedContact._id !== contact._id,
        );
      } else {
        return [...prevSelectedContacts, contact];
      }
    });
  }, []);

  const renderItem = useCallback(
    ({ item }: { item: Contact }) => {
      const isSelectedContact = selectedContacts.some(
        selectedItem => selectedItem._id === item._id,
      );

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
    [handleSelectItem, selectedContacts, sendingMessagesLoading, searchValue],
  );

  return (
    <>
      <FlashList
        numColumns={3}
        estimatedItemSize={normalizeSize(139)}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
        data={filteredContacts}
        renderItem={renderItem}
        extraData={selectedContacts}
      />
      {!showSendCaption && selectedContacts.length > 0 && (
        <Button
          overlay
          label={
            selectedContacts.length > 1 ? 'Start group chat' : 'Start chat'
          }
          onPress={() => {}}
          style={styles.button}
        />
      )}
      {showSendCaption && (
        <SendCaption
          setSendingMessagesLoading={setSendingMessagesLoading}
          setSelectedContacts={setSelectedContacts}
          selectedContacts={selectedContacts}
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
