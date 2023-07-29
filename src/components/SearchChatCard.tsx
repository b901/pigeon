import { Image, Pressable, StyleSheet } from 'react-native';
import Spacer from '~components/Spacer';
import CustomText from '~components/CustomText';
import { colors } from '~constants/colors';
import React from 'react';
import normalizeSize from '~utils/normalizeSize';

interface ISearchChatsCardProps {
  item: {
    id: number;
    firstName: string;
    lastName: string;
  };
  onPress: () => void;
  searchedSubstring: string;
}

const SearchChatsCard: React.FC<ISearchChatsCardProps> = ({
  item,
  onPress,
  searchedSubstring,
}) => {
  let itemName = item.firstName;
  if (searchedSubstring) {
    itemName = itemName.replace(searchedSubstring, '');
  }

  return (
    <Pressable onPress={onPress} style={styles.container}>
      <Image
        source={require('~assets/images/avatarPlaceholder.png')}
        style={styles.avatar}
      />
      <Spacer distance={'h6'} />
      {searchedSubstring && (
        <CustomText
          variant={'h4'}
          color={colors.primaryBlue}
          weight={'medium'}
          text={searchedSubstring}
        />
      )}
      <CustomText
        variant={'h4'}
        color={colors.black}
        weight={'medium'}
        text={itemName}
      />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    height: normalizeSize(70),
    width: '100%',
    alignItems: 'center',
  },
  avatar: {
    width: normalizeSize(70),
    height: normalizeSize(70),
  },
});

export default SearchChatsCard;
