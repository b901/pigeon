import React from 'react';
import { Image, Pressable, StyleSheet } from 'react-native';
import normalizeSize from '~utils/normalizeSize';

interface IRecentItemProps {
  item: {
    id: number;
    firstName: string;
    lastName: string;
  };
  onPress: () => void;
}

const RecentItem: React.FC<IRecentItemProps> = ({ item, onPress }) => {
  return (
    <Pressable onPress={onPress}>
      <Image
        source={require('~assets/images/avatarPlaceholder.png')}
        style={styles.avatar}
      />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  avatar: {
    width: normalizeSize(70),
    height: normalizeSize(70),
  },
});

export default RecentItem;
