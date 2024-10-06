import { Pressable, StyleSheet } from 'react-native';
import Spacer from '~components/Spacer';
import CustomText from '~components/CustomText';
import { colors } from '~constants/colors';
import React from 'react';
import normalizeSize from '~utils/normalizeSize';
import Avatar from '~components/Avatar';

interface ISearchChatsCardProps {
  data: {
    id: number;
    displayName: string;
    avatar: any;
  };
  onPress: () => void;
  searchedSubstring: string;
}

const SearchChatsCard: React.FC<ISearchChatsCardProps> = ({
  data,
  onPress,
  searchedSubstring,
}) => {
  if (searchedSubstring) {
    data.displayName = data.displayName.replace(searchedSubstring, '');
  }

  return (
    <Pressable onPress={onPress} style={styles.container}>
      <Avatar
        avatar={data.avatar}
        displayName={data.displayName}
        variant={'h4'}
      />
      <Spacer distance={'h5'} />
      {/*{searchedSubstring && (*/}
      {/*  <CustomText*/}
      {/*    variant={'h4'}*/}
      {/*    color={colors.primaryBlue}*/}
      {/*    weight={'medium'}*/}
      {/*    text={searchedSubstring}*/}
      {/*  />*/}
      {/*)}*/}
      <CustomText
        variant={'h4'}
        color={colors.black}
        weight={'medium'}
        text={data.displayName}
      />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
    marginBottom: normalizeSize(15),
  },
});

export default SearchChatsCard;
