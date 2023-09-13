import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import normalizeSize from '~utils/normalizeSize';
import Avatar from '~components/Avatar';

interface IRecentItemProps {
  data: {
    id: number;
    firstName: string;
    lastName: string;
    avatar: any;
  };
  onPress: () => void;
}

const RecentItem: React.FC<IRecentItemProps> = ({ data, onPress }) => {
  return (
    <Pressable onPress={onPress} style={styles.container}>
      <Avatar
        avatar={data.avatar}
        firstName={data.firstName}
        lastName={data.lastName}
        variant={'h4'}
      />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    marginRight: normalizeSize(15),
  },
});

export default RecentItem;
