import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import SearchContactsItem from '~components/SearchContactsItem';
import Button from '~components/Button';
import { distances } from '~constants/distances';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { FlashList } from '@shopify/flash-list';

interface IItem {
  id: number;
  firstName: string;
  lastName: string;
}

const DATA = [
  {
    id: 1,
    firstName: 'Sara',
    lastName: 'Koprivica',
  },
  {
    id: 2,
    firstName: 'Sava',
    lastName: 'Boksan',
  },
  {
    id: 3,
    firstName: 'Danica',
    lastName: 'Boksan',
  },
  {
    id: 4,
    firstName: 'Elena',
    lastName: 'Koprivica',
  },
  {
    id: 5,
    firstName: 'Mama',
    lastName: '',
  },
];

const ContactsSearchView = () => {
  useChangeAndroidNavBarColor();
  const [selectedItems, setSelectedItems] = useState<any>([]);

  const handleSelectItem = (item: IItem) => {
    const isAlreadySelected = selectedItems.find(
      (selectedItem: IItem) => selectedItem.id === item.id,
    );

    if (isAlreadySelected) {
      setSelectedItems(
        selectedItems.filter(
          (selectedItem: IItem) => selectedItem.id !== item.id,
        ),
      );
    } else {
      setSelectedItems([...selectedItems, item]);
    }
  };

  const renderRecentSearches = () => {
    return (
      <View style={styles.container}>
        <FlashList
          numColumns={3}
          estimatedItemSize={normalizeSize(139)}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.contentContainer}
          data={[...DATA]}
          renderItem={({ item, index }) => {
            const isSelectedItem = selectedItems.find(
              (selectedItem: IItem) => selectedItem.id === item.id,
            );

            return (
              <SearchContactsItem
                item={item}
                onPress={() => handleSelectItem(item)}
                searchedSubstring={'Sar'}
                isSelected={!!isSelectedItem}
              />
            );
          }}
          keyExtractor={(item, index) => index.toString()}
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
  const renderChatSearchResults = () => {};
  const renderMessageSearchResults = () => {};

  return <View style={styles.container}>{renderRecentSearches()}</View>;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  recentText: {
    paddingHorizontal: normalizeSize(30),
  },
  contentContainer: {
    paddingHorizontal: normalizeSize(30),
    paddingBottom: distances.h5 + distances.h2,
  },
  bottomBorder: {
    height: 1,
    backgroundColor: colors.bluishWhiteDark,
    width: '85%',
    alignSelf: 'center',
  },
  button: {
    position: 'absolute',
    bottom: distances.h5,
    alignSelf: 'center',
  },
});

export default ContactsSearchView;
