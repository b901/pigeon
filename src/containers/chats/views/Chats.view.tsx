import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import ChatListEmptyComponent from '~components/ChatListEmptyComponent';
import ChatCard from '~components/ChatCard';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { FlashList } from '@shopify/flash-list';

const DATA = [1, 2, 3, 4, 6, 7, 8, 9, 10, 11];

const ChatsView = () => {
  useChangeAndroidNavBarColor();

  const renderListOrSearchView = () => {
    return (
      <FlashList
        ListEmptyComponent={ChatListEmptyComponent}
        numColumns={1}
        estimatedItemSize={normalizeSize(110)}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
        data={DATA}
        renderItem={({ item, index }) => (
          <ChatCard key={index} isLast={index === DATA.length - 1} />
        )}
        keyExtractor={(item, index) => index.toString()}
      />
    );
  };

  return <View style={styles.container}>{renderListOrSearchView()}</View>;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  contentContainer: {
    paddingBottom:
      Platform.OS === 'ios' ? normalizeSize(100) : normalizeSize(80),
  },
});

export default ChatsView;
