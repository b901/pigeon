import React, { useCallback } from 'react';
import { Pressable, StyleSheet, View, ActivityIndicator } from 'react-native';
import normalizeSize from '~utils/normalizeSize';
import { colors } from '~constants/colors';
import CustomText from '~components/CustomText';
import { WhiteCheckmark } from '~assets/icons';
import Avatar from '~components/Avatar';
import Spacer from '~components/Spacer';

type ISearchContactsItemProps = {
  data: {
    _id: string;
    displayName: string;
    avatar?: string;
  };
  onPress: (item: any) => void;
  loading: boolean;
  searchedSubstring?: string;
  isSelected?: boolean;
};

const SearchContactsItem: React.FC<ISearchContactsItemProps> = ({
  data,
  onPress,
  loading,
  searchedSubstring,
  isSelected,
}) => {
  const renderLoadingOrWhiteCheckmark = useCallback(() => {
    if (loading) {
      return <ActivityIndicator size={'small'} color={colors.white} />;
    }
    return <WhiteCheckmark />;
  }, [loading]);

  const renderDisplayName = useCallback(() => {
    if (!searchedSubstring) {
      return (
        <CustomText
          variant={'h4'}
          color={colors.black}
          weight={'medium'}
          text={data.displayName}
        />
      );
    }

    const parts = data.displayName.split(
      new RegExp(`(${searchedSubstring})`, 'gi'),
    );

    return (
      <View style={styles.textContainer}>
        {parts.map((part, index) => (
          <CustomText
            key={index}
            variant={'h4'}
            color={
              part.toLowerCase() === searchedSubstring.toLowerCase()
                ? colors.primaryBlue
                : colors.black
            }
            weight={'medium'}
            text={part}
          />
        ))}
      </View>
    );
  }, [data.displayName, searchedSubstring]);

  return (
    <Pressable onPress={() => onPress(data)} style={styles.container}>
      <View style={styles.avatarContainer}>
        <Avatar
          avatar={data.avatar}
          displayName={data.displayName}
          variant={'h2'}
        />
        {isSelected && (
          <View style={styles.overlay}>{renderLoadingOrWhiteCheckmark()}</View>
        )}
      </View>
      <Spacer distance={'h6'} vertical />
      {renderDisplayName()}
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
  textContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
});

export default SearchContactsItem;
