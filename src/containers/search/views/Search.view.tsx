import React, { useState } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import CustomText from '~components/CustomText';
import Spacer from '~components/Spacer';
import SearchChatsCard from '~components/SearchChatCard';
import RecentItem from '~components/RecentSearchItem';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { FlashList } from '@shopify/flash-list';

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

const SearchView = () => {
  useChangeAndroidNavBarColor();
  const [buttonSelected, setButtonSelected] = useState(0);

  const renderSelectionButtons = () => {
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
            text={'Chats'}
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
            text={'Messages'}
          />
        </Pressable>
      </View>
    );
  };

  const renderRecentSearches = () => {
    return (
      <View style={styles.container}>
        <CustomText
          variant={'h5.5'}
          text={'Recent'}
          weight={'regular'}
          color={colors.darkGray}
          customStyle={styles.recentText}
        />
        <Spacer distance={'h6'} vertical />
        <FlashList
          estimatedItemSize={normalizeSize(70)}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.contentContainer}
          data={DATA}
          renderItem={({ item, index }) => (
            <RecentItem item={item} onPress={() => {}} />
          )}
          keyExtractor={(item, index) => index.toString()}
        />
        <Spacer distance={'h5'} vertical />
        {renderSelectionButtons()}
        <Spacer distance={'h5'} vertical />
        <FlashList
          numColumns={1}
          estimatedItemSize={normalizeSize(69)}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.contentContainer}
          data={[...DATA, ...DATA]}
          renderItem={({ item, index }) => (
            <SearchChatsCard
              item={item}
              onPress={() => {}}
              searchedSubstring={'Sar'}
            />
          )}
          keyExtractor={(item, index) => index.toString()}
        />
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
  },
});

export default SearchView;
