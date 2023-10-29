import React, { useCallback, useState, useEffect } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import GroupChatCard from '~components/GroupChatCard';
import ChatCard from '~components/ChatCard';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import useInitializeServerHandshake from '~hooks/useInitializeServerHandshake';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { useWallet } from '~providers/WalletProvider';
import { REALM_SCHEMA_NAMES } from '~constants/keys';
import { useFocusEffect } from '@react-navigation/native';

const HomeView = () => {
  useChangeAndroidNavBarColor();
  useInitializeServerHandshake();
  const { walletReady, walletRead } = useWallet();
  const [chats, setChats] = useState<any>(null);

  useFocusEffect(
    useCallback(() => {
      if (walletReady) {
        const allChats = walletRead({
          schema: REALM_SCHEMA_NAMES.CHAT,
        });

        if (allChats) {
          setChats(allChats);
        }
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [walletReady]),
  );

  const renderItem = ({ item, index }: { item: any; index: number }) => {
    const isLast = index === chats?.length - 1;
    return <ChatCard data={item} isLast={isLast} />;
  };

  return (
    <View style={styles.container}>
      <FlashList
        numColumns={1}
        estimatedItemSize={normalizeSize(113)}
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

export default HomeView;
