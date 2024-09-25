import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import normalizeSize from '~utils/normalizeSize';
import SearchContactsItem from '~components/SearchContactsItem';
import { FlashList } from '@shopify/flash-list';
import { useContacts } from '~providers/ContactsProvider';
import Button from '~components/Button';
import { distances } from '~constants/distances';

type Item = {
  _id: string;
  displayName: string;
  avatar?: string;
};

const ContactsList = () => {
  const { contacts } = useContacts();
  const [selectedItems, setSelectedItems] = useState<any>([]);

  const handleSelectItem = (item: Item) => {
    const isAlreadySelected = selectedItems.find(
      (selectedItem: Item) => selectedItem._id === item._id,
    );

    if (isAlreadySelected) {
      setSelectedItems(
        selectedItems.filter(
          (selectedItem: Item) => selectedItem._id !== item._id,
        ),
      );
    } else {
      setSelectedItems([...selectedItems, item]);
    }
  };

  return (
    <>
      <FlashList
        numColumns={3}
        estimatedItemSize={normalizeSize(139)}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
        data={[...contacts]}
        renderItem={({ item }: { item: Item }) => {
          const isSelectedItem = selectedItems.find(
            (selectedItem: Item) => selectedItem._id === item._id,
          );

          return (
            <SearchContactsItem
              data={item}
              onPress={() => handleSelectItem(item)}
              searchedSubstring={'Sar'}
              isSelected={!!isSelectedItem}
            />
          );
        }}
      />
      {selectedItems.length > 0 && (
        <Button
          overlay
          label={selectedItems.length > 1 ? 'Start group chat' : 'Start chat'}
          onPress={() => {}}
          style={styles.button}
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
