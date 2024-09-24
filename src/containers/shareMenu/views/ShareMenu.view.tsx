import React, { useLayoutEffect, useCallback } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ShareHeader } from '~containers/navigation/components/headers';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { useShareMenu } from '~providers/ShareMenuProvider';
import { colors } from '~constants/colors';

const ShareMenu = () => {
  useChangeAndroidNavBarColor();
  const navigation = useNavigation();
  const { handleReset } = useShareMenu();
  const [searchValue, setSearchValue] = React.useState('');

  const handleSearch = (value: string) => {
    setSearchValue(value);
  };

  const memoizedHeader = useCallback(() => {
    return (
      <ShareHeader
        handleSearch={handleSearch}
        searchValue={searchValue}
        additionalLeftButtonHandler={handleReset}
      />
    );
  }, [handleReset, searchValue]);

  useLayoutEffect(() => {
    navigation.setOptions({
      header: memoizedHeader,
    });
  }, [navigation, memoizedHeader]);

  return (
    <View style={styles.container}>
      <Text>Share</Text>
      {searchValue ? <Text>Searching for: {searchValue}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ShareMenu;
