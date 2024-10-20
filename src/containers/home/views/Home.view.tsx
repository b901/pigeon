import React, { useEffect, useState, useCallback } from 'react';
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
import { useRealm } from '@realm/react';
import PopUpModal from '~/components/PopUpModal';
import { BlueWarning } from '~assets/icons';
import { REALM_SCHEMA_NAMES } from '~constants/keys';

const HomeView = ({ route }: { route: any }) => {
  const realm = useRealm();
  const [chatIdToDelete, setChatIdToDelete] = useState<string | null>(null);
  const [deletionLoading, setDeletionLoading] = useState(false);
  useInitializeServerHandshake();
  useChangeAndroidNavBarColor();
  const isFocused = useIsFocused();
  const { chats, chatMessages } = useChatsAndGroups();
  const { loading, getNewAcceptedConnections } = useGetNewAcceptedConnections();

  const { params } = route;

  const handleDelete = useCallback(() => {
    realm.write(() => {
      setDeletionLoading(true);
      const chatToDelete = realm.objectForPrimaryKey(
        REALM_SCHEMA_NAMES.CHAT,
        chatIdToDelete,
      );

      const messagesToDelete = realm
        .objects(REALM_SCHEMA_NAMES.MESSAGE)
        .filtered(`chatId == "${chatIdToDelete}"`);

      if (chatToDelete) {
        realm.delete(chatToDelete);
      }

      if (messagesToDelete.length > 0) {
        realm.delete(messagesToDelete);
      }

      setChatIdToDelete(null);
      setDeletionLoading(false);
    });
  }, [chatIdToDelete, realm]);

  const renderItem = useCallback(({ item }: { item: any }) => {
    return (
      <ChatCard
        data={item}
        setChatIdToDelete={() => setChatIdToDelete(item?._id)}
      />
    );
  }, []);

  const closeDeletionModal = useCallback(() => {
    setChatIdToDelete(null);
  }, []);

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
      <PopUpModal
        isVisible={!!chatIdToDelete}
        onClose={closeDeletionModal}
        title={
          'Are you sure you want to delete selected this chat and all of its messages?'
        }
        icon={BlueWarning}
        primaryAction={handleDelete}
        primaryActionText={'Delete'}
        secondaryAction={closeDeletionModal}
        secondaryActionText={'Cancel'}
        primaryLoading={deletionLoading}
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
