import React from 'react';
import { TextInput, StyleSheet } from 'react-native';
import normalizeSize from '~utils/normalizeSize';
import { colors } from '~constants/colors';

interface CustomTextInputProps {
  placeholder: string;
  onBlur: () => void;
  onChangeText: () => void;
  value: string;
}

const CustomTextInput = ({
  placeholder,
  onBlur,
  onChangeText,
  value,
}: CustomTextInputProps) => {
  return (
    <TextInput
      placeholder={placeholder}
      onBlur={onBlur}
      onChangeText={onChangeText}
      value={value}
      style={styles.textInput}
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
  },
});

export default CustomTextInput;
