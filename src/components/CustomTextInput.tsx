import React, { ChangeEvent } from 'react';
import { TextInput, StyleSheet } from 'react-native';
import { useFonts, Inter_400Regular } from '@expo-google-fonts/inter';
import normalizeSize from '~utils/normalizeSize';
import { colors } from '~constants/colors';
import { fontSizes } from '~constants/fonts';

interface CustomTextInputProps {
  placeholder: string;
  onBlur: () => void;
  onChangeText: (event: string | ChangeEvent<Element>) => void;
  value: string;
  maxLength?: number;
}

const CustomTextInput: React.FC<CustomTextInputProps> = ({
  placeholder,
  onBlur,
  onChangeText,
  value,
  maxLength = 25,
}) => {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <TextInput
      maxLength={maxLength}
      placeholder={placeholder}
      onBlur={onBlur}
      onChangeText={onChangeText}
      value={value}
      style={styles.textInput}
      placeholderTextColor={colors.darkGray}
    />
  );
};

const styles = StyleSheet.create({
  textInput: {
    width: '100%',
    height: normalizeSize(50),
    borderWidth: 1,
    borderRadius: normalizeSize(10),
    borderColor: colors.bluishWhiteDark,
    backgroundColor: colors.bluishWhiteLight,
    paddingHorizontal: normalizeSize(15),
    fontFamily: 'Inter_400Regular',
    fontSize: fontSizes.h6,
    color: colors.darkGray,
  },
});

export default CustomTextInput;
