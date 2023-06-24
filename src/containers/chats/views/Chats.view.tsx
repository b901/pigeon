import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import ChatListEmptyComponent from '~components/ChatListEmptyComponent';
import ChatCard from '~components/ChatCard';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { FlashList } from '@shopify/flash-list';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';

const DATA = [1, 2, 3, 4, 6, 7, 8, 9, 10, 11];

const ChatsView = () => {
  useChangeAndroidNavBarColor();

  return (
    <View style={styles.container}>
      <FlashList
        ListEmptyComponent={ChatListEmptyComponent}
        estimatedItemSize={388}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
        data={[]}
        renderItem={({ item, index }) => (
          <ChatCard key={index} isLast={index === DATA.length - 1} />
        )}
        keyExtractor={(item, index) => index.toString()}
      />
    </View>
  );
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
