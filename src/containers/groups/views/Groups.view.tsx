import React from 'react';
import { View, FlatList, StyleSheet, Platform } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import ChatCard from '~components/ChatCard';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';

const DATA = [1, 2, 3, 4, 6, 7, 8, 9, 10];

const GroupsView = () => {
  return (
    <View style={styles.container}>
      <FlatList
        contentContainerStyle={styles.contentContainer}
        data={DATA}
        renderItem={({ item, index }) => (
          <ChatCard isLast={index === DATA.length - 1} />
        )}
        keyExtractor={item => item.toString()}
      />
      <LinearGradient
        pointerEvents={'none'}
        colors={['rgba(255, 255, 255, 0)', colors.white]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.gradient}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '30%',
  },
  contentContainer: {
    paddingBottom:
      Platform.OS === 'ios' ? normalizeSize(100) : normalizeSize(80),
  },
});

export default GroupsView;
