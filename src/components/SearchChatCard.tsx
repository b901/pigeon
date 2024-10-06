import React, { useCallback } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Spacer from '~components/Spacer';
import CustomText from '~components/CustomText';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import Avatar from '~components/Avatar';

interface ISearchChatsCardProps {
  data: {
    id: string;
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
  const renderDisplayName = useCallback(() => {
    if (!searchedSubstring) {
      return (
        <CustomText
          variant="h4"
          color={colors.black}
          weight="medium"
          text={data.displayName}
        />
      );
    }

    const regex = new RegExp(`(${searchedSubstring})`, 'gi');
    const parts = data.displayName.split(regex);

    return (
      <View style={styles.textContainer}>
        {parts.map((part, index) => (
          <CustomText
            key={index}
            variant="h4"
            color={
              part.toLowerCase() === searchedSubstring.toLowerCase()
                ? colors.primaryBlue
                : colors.black
            }
            weight="medium"
            text={part}
          />
        ))}
      </View>
    );
  }, [data.displayName, searchedSubstring]);

  return (
    <Pressable onPress={onPress} style={styles.container}>
      <Avatar
        avatar={data.avatar}
        displayName={data.displayName}
        variant="h4"
      />
      <Spacer distance="h5" />
      {renderDisplayName()}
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
  textContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    flex: 1,
  },
});

export default SearchChatsCard;
