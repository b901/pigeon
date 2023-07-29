import React from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import normalizeSize from '~utils/normalizeSize';
import { colors } from '~constants/colors';
import CustomText from '~components/CustomText';
import { WhiteCheckmark } from '~assets/icons';

interface ISearchContactsItemProps {
  item: {
    id: number;
    firstName: string;
    lastName: string;
  };
  onPress: (item: any) => void;
  searchedSubstring?: string;
  isSelected?: boolean;
}

const SearchContactsItem: React.FC<ISearchContactsItemProps> = ({
  item,
  onPress,
  searchedSubstring,
  isSelected,
}) => {
  return (
    <Pressable onPress={onPress} style={styles.container}>
      <View style={styles.avatarContainer}>
        <Image
          source={require('~assets/images/avatarPlaceholder.png')}
          style={styles.avatar}
        />
        {isSelected && (
          <View style={styles.overlay}>
            <WhiteCheckmark />
          </View>
        )}
      </View>
      <CustomText
        variant={'h4'}
        color={colors.black}
        weight={'medium'}
        text={item?.firstName}
      />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: normalizeSize(20),
  },
  avatarContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: normalizeSize(100),
    height: normalizeSize(100),
  },
  overlay: {
    position: 'absolute',
    width: normalizeSize(80),
    height: normalizeSize(80),
    backgroundColor: 'rgba(46, 99 ,200 ,0.7)',
    borderRadius: normalizeSize(80 / 2),
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default SearchContactsItem;
