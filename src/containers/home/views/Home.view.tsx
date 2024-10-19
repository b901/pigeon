import React, { useEffect } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import ChatCard from '~components/ChatCard';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { useChatsAndGroups } from '~providers/ChatsAndGroupsProvider';
import { useIsFocused } from '@react-navigation/native';
import useGetNewAcceptedConnections from '~hooks/useGetNewAcceptedConnections';
import useInitializeServerHandshake from '~hooks/useInitializeServerHandshake';
import { ASYNC_STORAGE_KEYS } from '~constants/keys';
import { getData, removeData } from '~utils/asyncStorage';
import ChatListEmptyComponent from '~components/ChatListEmptyComponent';
import ChatCardSeparator from '~components/ChatCardSeparator';

const HomeView = ({ route }: { route: any }) => {
  useInitializeServerHandshake();
  useChangeAndroidNavBarColor();
  const isFocused = useIsFocused();
  const { chats, chatMessages } = useChatsAndGroups();
  const { loading, getNewAcceptedConnections } = useGetNewAcceptedConnections();

  const { params } = route;

  const renderItem = ({ item }: { item: any }) => {
    return <ChatCard data={item} />;
  };

  useEffect(() => {
    const checkForNewConnections = async () => {
      const value = await getData(
        ASYNC_STORAGE_KEYS.TRIGGER_GET_NEW_CONNECTIONS,
      );

      if (
        value?.triggerGetNewAcceptedConnections ||
        params?.triggerGetNewAcceptedConnections
      ) {
        await getNewAcceptedConnections();
        await removeData(ASYNC_STORAGE_KEYS.TRIGGER_GET_NEW_CONNECTIONS);
      }
    };

    checkForNewConnections();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params?.triggerGetNewAcceptedConnections, isFocused]);

  return (
    <View style={styles.container}>
      <FlashList
        refreshing={loading}
        onRefresh={getNewAcceptedConnections}
        numColumns={1}
        keyExtractor={item => item._id}
        estimatedItemSize={normalizeSize(119)}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        data={chats}
        renderItem={renderItem}
        extraData={chatMessages}
        ListEmptyComponent={ChatListEmptyComponent}
        ItemSeparatorComponent={ChatCardSeparator}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: colors.white,
  },
  contentContainer: {
    paddingTop: normalizeSize(10),
    paddingBottom: Platform.select({
      ios: normalizeSize(80),
      android: normalizeSize(60),
    }),
  },
});

export default HomeView;
