import React, { useEffect } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import GroupChatCard from '~components/GroupChatCard';
import ChatCard from '~components/ChatCard';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { generatePeerDID } from '~utils/cryptographyHelpers';
import { useWallet } from '~providers/WalletProvider';
import { FlashList } from '@shopify/flash-list';
import PROFILE from '~mocks';

const HomeView = () => {
  useChangeAndroidNavBarColor();
  const { walletRead, walletWrite } = useWallet();

  useEffect(() => {
    generatePeerDID({ walletRead, walletWrite });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const renderListOrSearchView = () => {
    const groupedChatsAndGroups = [...PROFILE.chats, ...PROFILE.groups];

    return (
      <FlashList
        numColumns={1}
        estimatedItemSize={normalizeSize(108)}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        data={[...groupedChatsAndGroups]}
        renderItem={({ item, index }) => {
          const isGroupChat = item.members.length > 1;

          if (isGroupChat) {
            return (
              <GroupChatCard
                data={item}
                isLast={index === groupedChatsAndGroups.length - 1}
              />
            );
          }

          return (
            <ChatCard
              data={item}
              isLast={index === groupedChatsAndGroups.length - 1}
            />
          );
        }}
        keyExtractor={(item, index) => index.toString()}
      />
    );
  };

  return <View style={styles.container}>{renderListOrSearchView()}</View>;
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
