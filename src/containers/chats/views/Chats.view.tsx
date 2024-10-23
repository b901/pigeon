import React, { useCallback, useState } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import ChatListEmptyComponent from '~components/ChatListEmptyComponent';
import ChatCard from '~components/ChatCard';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { useChatsAndGroups } from '~providers/ChatsAndGroupsProvider';
import ChatCardSeparator from '~components/ChatCardSeparator';
import PopUpModal from '~/components/PopUpModal';
import { BlueWarning } from '~assets/icons';
import { useRealm } from '@realm/react';
import { deleteChat } from '~utils/cryptographyHelpers';

const ChatsView = () => {
  const realm = useRealm();
  const [chatIdToDelete, setChatIdToDelete] = useState<string | null>(null);
  const [deletionLoading, setDeletionLoading] = useState(false);
  useChangeAndroidNavBarColor();
  const { chats } = useChatsAndGroups();

  const handleDelete = useCallback(() => {
    setDeletionLoading(true);
    deleteChat(realm, chatIdToDelete);
    setChatIdToDelete(null);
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
    setChatIdToDelete(null);
  }, []);

  const validChats = chats.filter((chat: any) => chat.isValid());

  return (
    <View style={styles.container}>
      <FlashList
        ListEmptyComponent={ChatListEmptyComponent}
        numColumns={1}
        estimatedItemSize={normalizeSize(119)}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
        data={validChats}
        renderItem={renderItem}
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
    flex: 1,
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

export default ChatsView;
