import React, { useEffect } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import ChatCard from '~components/ChatCard';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { useChatsAndGroups } from '~providers/ChatsAndGroupsProvider';
import { usePushNotifications } from '~providers/PushNotificationsProvider.tsx';
import { useIsFocused } from '@react-navigation/native';

const HomeView = ({ route }: { route: any }) => {
  useChangeAndroidNavBarColor();
  const isFocused = useIsFocused();
  const { chats } = useChatsAndGroups();
  const { loading, getNewAcceptedConnections } = usePushNotifications();

  const { params } = route;

  const renderItem = ({ item, index }: { item: any; index: number }) => {
    const isLast = index === chats?.length - 1;
    return <ChatCard data={item} isLast={isLast} index={index} />;
  };

  const handleGetNewAcceptedConnections = () => {
    getNewAcceptedConnections().catch(e => {
      console.log(e);
    });
  };

  useEffect(() => {
    if (params?.triggerGetNewAcceptedConnections && isFocused) {
      handleGetNewAcceptedConnections();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params?.triggerGetNewAcceptedConnections, isFocused]);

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
