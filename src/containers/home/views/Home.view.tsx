import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import ChatCard from '~components/ChatCard';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { useChatsAndGroups } from '~providers/ChatsAndGroupsProvider';
import { useNotifications } from '~providers/NotificationsProvider';

const HomeView = () => {
  useChangeAndroidNavBarColor();
  const { chats } = useChatsAndGroups();
  const {
    loading,
    getNewAcceptedConnections,
    setNewAcceptedConnectionsLoading,
  } = useNotifications();

  const renderItem = ({ item, index }: { item: any; index: number }) => {
    const isLast = index === chats?.length - 1;
    return <ChatCard data={item} isLast={isLast} />;
  };

  const handleGetNewAcceptedConnections = () => {
    getNewAcceptedConnections()
      .then(() => {
        setNewAcceptedConnectionsLoading(false);
      })
      .catch(e => {
        setNewAcceptedConnectionsLoading(false);
        console.log(e);
      });
  };

  return (
    <View style={styles.container}>
      <FlashList
        refreshing={loading}
        onRefresh={handleGetNewAcceptedConnections}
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
