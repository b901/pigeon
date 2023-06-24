import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import GroupChatCard from '~components/GroupChatCard';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';

const DATA = [1, 2, 3, 4, 6, 7, 8, 9, 10, 11];

const GroupsView = () => {
  useChangeAndroidNavBarColor();

  return (
    <View style={styles.container}>
      <FlashList
        estimatedItemSize={388}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        data={DATA}
        renderItem={({ item, index }) => (
          <GroupChatCard isLast={index === DATA.length - 1} />
        )}
        keyExtractor={item => item.toString()}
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
