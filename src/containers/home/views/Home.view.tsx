import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import ChatCard from '~components/ChatCard';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { useChatsAndGroups } from '~providers/ChatsAndGroupsProvider';
import { useIsFocused } from '@react-navigation/native';
import useGetNewAcceptedConnections from '~hooks/useGetNewAcceptedConnections';
import { useServerHandshake } from '~providers/ServerHandshakeProvider';
import { ASYNC_STORAGE_KEYS } from '~constants/keys';
import { getData, removeData } from '~utils/asyncStorage';
import ChatListEmptyComponent from '~components/ChatListEmptyComponent';
import ChatCardSeparator from '~components/ChatCardSeparator';
import { useRealm } from '@realm/react';
import PopUpModal from '~/components/PopUpModal';
import { BlueWarning } from '~assets/icons';
import { deleteChat } from '~utils/cryptographyHelpers';

const HomeView = ({ route }: { route: any }) => {
  const realm = useRealm();
  const [chatIdToDelete, setChatIdToDelete] = useState('');
  const [deletionLoading, setDeletionLoading] = useState(false);
  const {
    loading: handshakeLoading,
    error: handshakeError,
    retryHandshake,
  } = useServerHandshake();
  useChangeAndroidNavBarColor();
  const isFocused = useIsFocused();
  const { chats, chatMessages } = useChatsAndGroups();
  const { loading, getNewAcceptedConnections } = useGetNewAcceptedConnections();

  const { params } = route;

  const handleDelete = useCallback(() => {
    setDeletionLoading(true);
    deleteChat(realm, chatIdToDelete);
    setChatIdToDelete('');
    setDeletionLoading(false);
  }, [chatIdToDelete, realm]);

  const renderItem = useCallback(({ item }: { item: any }) => {
    if (!item?.isValid()) {
      return null;
    }

    try {
      return (
        <ChatCard
          data={item}
          setChatIdToDelete={() => setChatIdToDelete(item._id)}
        />
      );
    } catch {
      return null;
    }
  }, []);

  const closeDeletionModal = useCallback(() => {
    setChatIdToDelete('');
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
  }, [
    params?.triggerGetNewAcceptedConnections,
    isFocused,
    getNewAcceptedConnections,
  ]);

  const validChats = useMemo(
    () => chats.filter((chat: any) => chat.isValid()),
    [chats],
  );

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
        data={validChats}
        renderItem={renderItem}
        extraData={chatMessages}
        ListEmptyComponent={
          <ChatListEmptyComponent
            retryHandshake={retryHandshake}
            handshakeError={handshakeError}
          />
        }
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
