import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import GroupChatCard from '~components/GroupChatCard';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import ChatListEmptyComponent from '~components/ChatListEmptyComponent';
import normalizeSize from '~utils/normalizeSize';
import { colors } from '~constants/colors';
import PROFILE from '~mocks';

const GroupsView = () => {
  useChangeAndroidNavBarColor();

  const groups = PROFILE.groups;

  return (
    <View style={styles.container}>
      <FlashList
        ListEmptyComponent={ChatListEmptyComponent}
        numColumns={1}
        estimatedItemSize={normalizeSize(110)}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        data={[...groups]}
        renderItem={({ item, index }) => (
          <GroupChatCard data={item} isLast={index === groups.length - 1} />
        )}
        keyExtractor={(item, index) => index.toString()}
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

export default GroupsView;
