import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import SearchContactsItem from '~components/SearchContactsItem';
import Button from '~components/Button';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import normalizeSize from '~utils/normalizeSize';
import { distances } from '~constants/distances';
import { colors } from '~constants/colors';
import PROFILE from '~mocks';

interface IItem {
  id: number;
  firstName: string;
  lastName: string;
  avatar: any;
}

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
          data={[...PROFILE.contacts]}
          renderItem={({ item }) => {
            const isSelectedItem = selectedItems.find(
              (selectedItem: IItem) => selectedItem.id === item.id,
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
    paddingTop: distances['h5.5'],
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
