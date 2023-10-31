import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import ChatCard from '~components/ChatCard';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import useInitializeServerHandshake from '~hooks/useInitializeServerHandshake';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { useChatsAndGroups } from '~providers/ChatsAndGroupsProvider';
import LongPressPopUp from '~components/LongPressPopUp';

const HomeView = () => {
  useChangeAndroidNavBarColor();
  useInitializeServerHandshake();
  const { chats } = useChatsAndGroups();

  const renderItem = ({ item, index }: { item: any; index: number }) => {
    const isLast = index === chats?.length - 1;
    return <ChatCard data={item} isLast={isLast} />;
  };

  return (
    <View style={styles.container}>
      <LongPressPopUp />
      {/*<FlashList*/}
      {/*  numColumns={1}*/}
      {/*  estimatedItemSize={normalizeSize(113)}*/}
      {/*  contentContainerStyle={styles.contentContainer}*/}
      {/*  showsVerticalScrollIndicator={false}*/}
      {/*  data={chats}*/}
      {/*  renderItem={renderItem}*/}
      {/*/>*/}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentContainer: {
    paddingBottom:
      Platform.OS === 'ios' ? normalizeSize(100) : normalizeSize(80),
  },
});

export default HomeView;
