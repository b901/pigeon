import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import ChatCard from '~components/ChatCard';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { useChatsAndGroups } from '~providers/ChatsAndGroupsProvider';
import { useIsFocused } from '@react-navigation/native';
import useGetNewAcceptedConnections from '~hooks/useGetNewAcceptedConnections.ts';
import useInitializeServerHandshake from '~hooks/useInitializeServerHandshake.ts';
import { ASYNC_STORAGE_KEYS } from '~constants/keys.ts';
import { getData, removeData } from '~utils/asyncStorage.ts';

const HomeView = ({ route }: { route: any }) => {
  useInitializeServerHandshake();
  useChangeAndroidNavBarColor();
  const [triggerGetNewConnections, setTriggerGetNewConnections] =
    useState(false);
  const isFocused = useIsFocused();
  const { chats } = useChatsAndGroups();
  const { loading, getNewAcceptedConnections } = useGetNewAcceptedConnections();

  const { params } = route;

  const renderItem = ({ item, index }: { item: any; index: number }) => {
    const isLast = index === chats?.length - 1;
    return <ChatCard data={item} isLast={isLast} index={index} />;
  };

  // useEffect(() => {
  //   getData(ASYNC_STORAGE_KEYS.TRIGGER_GET_NEW_CONNECTIONS).then(value => {
  //     if (value?.triggerGetNewAcceptedConnections) {
  //       setTriggerGetNewConnections(true);
  //     }
  //   });
  // }, []);

  useEffect(() => {
    const checkForNewConnections = async () => {
      const value = await getData(
        ASYNC_STORAGE_KEYS.TRIGGER_GET_NEW_CONNECTIONS,
      );
      if (
        value?.triggerGetNewAcceptedConnections ||
        params?.triggerGetNewAcceptedConnections
      ) {
        console.log('here');
        await getNewAcceptedConnections();
        await removeData(ASYNC_STORAGE_KEYS.TRIGGER_GET_NEW_CONNECTIONS);
      }
    };

    checkForNewConnections();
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
    paddingBottom:
      Platform.OS === 'ios' ? normalizeSize(100) : normalizeSize(80),
  },
});

export default HomeView;
