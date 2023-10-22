import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import GroupChatCard from '~components/GroupChatCard';
import ChatCard from '~components/ChatCard';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import useInitializeServerHandshake from '~hooks/useInitializeServerHandshake';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';

const MOCK_CONTACTS = [
  {
    id: 1,
    firstName: 'Sara',
    lastName: 'Koprivica',
    avatar: require('~assets/images/sara.png'),
  },
];

const HomeView = () => {
  useChangeAndroidNavBarColor();
  useInitializeServerHandshake();

  const renderItem = ({ item, index }: { item: any; index: number }) => {
    return <ChatCard data={item} isLast={true} />;
  };

  return (
    <View style={styles.container}>
      <FlashList
        numColumns={1}
        estimatedItemSize={normalizeSize(108)}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        data={MOCK_CONTACTS}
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
