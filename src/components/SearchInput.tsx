import React, { ChangeEvent } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFonts, Inter_400Regular } from '@expo-google-fonts/inter';
import normalizeSize from '~utils/normalizeSize';
import { colors } from '~constants/colors';
import { fontSizes } from '~constants/fonts';
import { LeftArrow } from '~assets/icons';
import IconButton from '~components/IconButton';

interface ISearchInputProps {
  placeholder: string;
  onChangeText: (event: string | ChangeEvent<Element>) => void;
  value: string;
  maxLength?: number;
}

const SearchInput: React.FC<ISearchInputProps> = ({
  placeholder,
  onChangeText,
  value,
  maxLength = 25,
}) => {
  const navigation = useNavigation<any>();
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
  });

  const handleBackPress = () => {
    navigation.goBack();
  };

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={styles.container}>
      <IconButton
        icon={LeftArrow}
        onPress={handleBackPress}
        style={styles.leftArrow}
      />
      <TextInput
        autoFocus
        maxLength={maxLength}
        placeholder={placeholder}
        onChangeText={onChangeText}
        value={value}
        style={styles.textInput}
        placeholderTextColor={colors.darkGray}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  leftArrow: {
    position: 'absolute',
    zIndex: 1,
    left: normalizeSize(26),
  },
  textInput: {
    height: normalizeSize(52),
    width: '100%',
    borderWidth: 1,
    borderRadius: normalizeSize(52 / 2),
    borderColor: colors.bluishWhiteDark,
    backgroundColor: colors.white,
    paddingHorizontal: normalizeSize(60),
    fontFamily: 'Inter_400Regular',
    fontSize: fontSizes.h6,
    color: colors.darkGray,
  },
});

export default SearchInput;
