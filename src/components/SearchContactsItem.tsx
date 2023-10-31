import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import normalizeSize from '~utils/normalizeSize';
import { colors } from '~constants/colors';
import CustomText from '~components/CustomText';
import { WhiteCheckmark } from '~assets/icons';
import Avatar from '~components/Avatar';
import Spacer from '~components/Spacer';

interface ISearchContactsItemProps {
  data: {
    _id: string;
    displayName: string;
    avatar?: string;
  };
  onPress: (item: any) => void;
  searchedSubstring?: string;
  isSelected?: boolean;
}

const SearchContactsItem: React.FC<ISearchContactsItemProps> = ({
  data,
  onPress,
  searchedSubstring,
  isSelected,
}) => {
  return (
    <Pressable onPress={onPress} style={styles.container}>
      <View style={styles.avatarContainer}>
        <Avatar
          avatar={data.avatar}
          displayName={data.displayName}
          variant={'h2'}
        />
        {isSelected && (
          <View style={styles.overlay}>
            <WhiteCheckmark />
          </View>
        )}
      </View>
      <Spacer distance={'h6'} vertical />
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
    alignItems: 'center',
    marginBottom: normalizeSize(20),
  },
  avatarContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  overlay: {
    position: 'absolute',
    width: normalizeSize(80),
    height: normalizeSize(80),
    backgroundColor: 'rgba(46,99,200,0.7)',
    borderRadius: normalizeSize(80 / 2),
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default SearchContactsItem;
