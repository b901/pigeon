import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import ChatCard from '~components/ChatCard';
import GroupChatCard from '~components/GroupChatCard';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { FlashList } from '@shopify/flash-list';

const DATA = [1, 2, 3, 4, 6, 7, 8, 9, 10, 11];

const HomeView = () => {
  return (
    <View style={styles.container}>
      <LinearGradient
        pointerEvents={'none'}
        colors={['rgba(255, 255, 255, 0)', colors.white]}
        start={{ x: 0, y: 1 }}
        end={{ x: 0, y: 0 }}
        style={styles.gradientTop}
      />
      <FlashList
        estimatedItemSize={388}
        contentContainerStyle={styles.contentContainer}
        data={DATA}
        renderItem={({ item, index }) => (
          <GroupChatCard isLast={index === DATA.length - 1} />
        )}
        keyExtractor={item => item.toString()}
      />
      <LinearGradient
        pointerEvents={'none'}
        colors={['rgba(255, 255, 255, 0)', colors.white]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.gradientBottom}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  gradientBottom: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '20%',
  },
  gradientTop: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: '7%',
    zIndex: 1,
  },
  contentContainer: {
    paddingBottom:
      Platform.OS === 'ios' ? normalizeSize(100) : normalizeSize(80),
  },
});

export default HomeView;
