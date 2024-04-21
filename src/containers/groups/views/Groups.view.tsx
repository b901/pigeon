import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import ChatListEmptyComponent from '~components/ChatListEmptyComponent';
import normalizeSize from '~utils/normalizeSize';
import { colors } from '~constants/colors';
import { useChatsAndGroups } from '~providers/ChatsAndGroupsProvider.tsx';
import ChatCard from '~components/ChatCard.tsx';

const GroupsView = () => {
  useChangeAndroidNavBarColor();
  const { chats } = useChatsAndGroups(); // TODO: Swap chats for groups later on.

  const renderItem = ({ item, index }: { item: any; index: number }) => {
    const isLast = index === chats?.length - 1;
    return <ChatCard data={item} isLast={isLast} index={index} />;
  };

  return (
    <View style={styles.container}>
      <FlashList
        ListEmptyComponent={ChatListEmptyComponent}
        numColumns={1}
        estimatedItemSize={normalizeSize(119)}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        data={chats}
        renderItem={renderItem}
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

export default GroupsView;
