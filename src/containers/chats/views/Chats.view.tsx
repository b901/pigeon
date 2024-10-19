import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import ChatListEmptyComponent from '~components/ChatListEmptyComponent';
import ChatCard from '~components/ChatCard';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { useChatsAndGroups } from '~providers/ChatsAndGroupsProvider';
import ChatCardSeparator from '~components/ChatCardSeparator';

const ChatsView = () => {
  useChangeAndroidNavBarColor();
  const { chats } = useChatsAndGroups();

  const renderItem = ({ item }: { item: any }) => {
    return <ChatCard data={item} />;
  };

  return (
    <View style={styles.container}>
      <FlashList
        ListEmptyComponent={ChatListEmptyComponent}
        numColumns={1}
        estimatedItemSize={normalizeSize(119)}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
        data={chats}
        renderItem={renderItem}
        ItemSeparatorComponent={ChatCardSeparator}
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
    paddingTop: normalizeSize(20),
    paddingBottom: Platform.select({
      ios: normalizeSize(80),
      android: normalizeSize(60),
    }),
  },
});

export default ChatsView;
