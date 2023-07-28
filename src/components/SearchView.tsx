import React, { useState } from 'react';
import { View, StyleSheet, Pressable, Image } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import CustomText from '~components/CustomText';
import Spacer from '~components/Spacer';

const DATA = [
  {
    id: 1,
    name: 'Bogdan Boksan',
  },
  {
    id: 2,
    name: 'Sara Koprivica',
  },
  {
    id: 3,
    name: 'Sava Boksan',
  },
  {
    id: 4,
    name: 'Danica Boksan',
  },
  {
    id: 5,
    name: 'Elena Koprivica',
  },
];

const RecentItem = ({ item, onPress }) => {
  return (
    <Pressable onPress={onPress}>
      <Image
        source={require('~assets/images/avatarPlaceholder.png')}
        style={styles.avatar}
      />
    </Pressable>
  );
};

const SearchView = () => {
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
      <View>
        <CustomText
          variant={'h5.5'}
          text={'Recent'}
          weight={'regular'}
          color={colors.darkGray}
          customStyle={{ paddingHorizontal: normalizeSize(20) }}
        />
        <Spacer distance={'h6'} vertical />
        <FlashList
          horizontal
          estimatedItemSize={70}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: normalizeSize(20) }}
          data={DATA}
          renderItem={({ item, index }) => (
            <RecentItem item={item} onPress={() => {}} />
          )}
          keyExtractor={(item, index) => index.toString()}
        />
        <Spacer distance={'h5'} vertical />
        {renderSelectionButtons()}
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
  avatar: {
    width: normalizeSize(70),
    height: normalizeSize(70),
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
});

export default SearchView;
