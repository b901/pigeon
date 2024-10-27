import React, {
  useLayoutEffect,
  useCallback,
  useState,
  useMemo,
  useEffect,
} from 'react';
import { StyleSheet, View } from 'react-native';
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
import PopUpModal from '~/components/PopUpModal';
import { deleteContact, startNewChat } from '~utils/cryptographyHelpers';
import { BlueWarning } from '~assets/icons';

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
  const [openContactDeletionModal, setOpenContactDeletionModal] =
    useState(false);
  const [contactDeletionLoading, setContactDeletionLoading] = useState(false);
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
      if (!item?.isValid()) {
        return null;
      }

      try {
        const isSelectedContact =
          (selectedContact && selectedContact._id === item._id) || undefined;

        const selectItem = () => handleSelectItem(item);

        return (
          <SearchContactsItem
            loading={sendingMessagesLoading}
            data={{
              _id: item._id,
              displayName: item.displayName,
              avatar: item.avatar,
            }}
            onPress={selectItem}
            searchedSubstring={searchValue}
            isSelected={isSelectedContact}
          />
        );
      } catch {
        return null;
      }
    },
    [handleSelectItem, selectedContact, sendingMessagesLoading, searchValue],
  );

  const handleStartNewChat = useCallback(() => {
    startNewChat(realm, selectedContact?._id, navigation);
  }, [selectedContact, realm, navigation]);

  const toggleOpenContactDeletionModal = useCallback(() => {
    setOpenContactDeletionModal(prev => !prev);
  }, []);

  const handleDeleteContact = useCallback(() => {
    try {
      setContactDeletionLoading(true);
      deleteContact(realm, selectedContact?._id);
    } catch (error) {
      console.log('Error deleting contact', error);
    } finally {
      setContactDeletionLoading(false);
      setSelectedContact(null);
      setOpenContactDeletionModal(false);
    }
  }, [realm, selectedContact]);

  const validFilteredContacts = useMemo(() => {
    return filteredContacts.filter((contact: any) => contact.isValid());
  }, [filteredContacts]);

  return (
    <>
      <FlashList
        numColumns={3}
        estimatedItemSize={normalizeSize(139)}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
        data={validFilteredContacts}
        renderItem={renderItem}
        extraData={selectedContact}
      />
      {!showSendCaption && selectedContact && (
        <View style={styles.buttonContainer}>
          <Button overlay label="Start chat" onPress={handleStartNewChat} />
          <Button
            contour
            label="Delete"
            onPress={toggleOpenContactDeletionModal}
          />
        </View>
      )}
      {showSendCaption && selectedContact && (
        <SendCaption
          setSendingMessagesLoading={setSendingMessagesLoading}
          setSelectedContact={setSelectedContact}
          selectedContact={selectedContact}
          sendingMessagesLoading={sendingMessagesLoading}
        />
      )}
      <PopUpModal
        isVisible={openContactDeletionModal}
        onClose={toggleOpenContactDeletionModal}
        title={
          "Are you sure you want to delete the selected contact? You won't be able to chat with them anymore."
        }
        icon={BlueWarning}
        primaryAction={handleDeleteContact}
        primaryActionText={'Delete'}
        secondaryAction={toggleOpenContactDeletionModal}
        secondaryActionText={'Cancel'}
        primaryLoading={contactDeletionLoading}
      />
    </>
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    paddingHorizontal: normalizeSize(30),
    paddingTop: normalizeSize(15),
  },
  buttonContainer: {
    position: 'absolute',
    flexDirection: 'row',
    justifyContent: 'space-between',
    bottom: distances.h1 - distances.h5,
    width: '100%',
    paddingHorizontal: normalizeSize(20),
  },
});

export default ContactsList;
