import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import SearchContactsItem from '~components/SearchContactsItem';
import { distances } from '~constants/distances';
import Button from '~components/Button';
import { FlashList } from '@shopify/flash-list';
import { useContacts } from '~providers/ContactsProvider';

interface IItem {
  _id: string;
  displayName: string;
  avatar?: string;
}

const ContactsView = () => {
  useChangeAndroidNavBarColor();
  const { contacts } = useContacts();
  const [selectedItems, setSelectedItems] = useState<any>([]);

  const handleSelectItem = (item: IItem) => {
    const isAlreadySelected = selectedItems.find(
      (selectedItem: IItem) => selectedItem._id === item._id,
    );

    if (isAlreadySelected) {
      setSelectedItems(
        selectedItems.filter(
          (selectedItem: IItem) => selectedItem._id !== item._id,
        ),
      );
    } else {
      setSelectedItems([...selectedItems, item]);
    }
  };

  return (
    <View style={styles.container}>
      <FlashList
        numColumns={3}
        estimatedItemSize={normalizeSize(139)}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
        data={[...contacts]}
        renderItem={({ item }) => {
          console.log(item);
          const isSelectedItem = selectedItems.find(
            (selectedItem: IItem) => selectedItem._id === item._id,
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
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  contentContainer: {
    paddingHorizontal: normalizeSize(30),
    paddingTop: normalizeSize(15),
  },
  columnWrapper: {
    flex: 1,
    justifyContent: 'space-between',
  },
  button: {
    position: 'absolute',
    bottom: distances.h1 - distances.h5,
    alignSelf: 'center',
  },
});

export default ContactsView;
