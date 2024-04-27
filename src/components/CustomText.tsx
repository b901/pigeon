import React from 'react';
import { Text, StyleSheet } from 'react-native';
import {
  useFonts,
  Inter_300Light,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
} from '@expo-google-fonts/inter';
import { fontSizes } from '~constants/fonts';

type TextVariants =
  | 'h0'
  | 'h1'
  | 'h1.5'
  | 'h2'
  | 'h2.5'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h5.5'
  | 'h6'
  | 'h7'
  | 'h8';

type TextWeights = 'light' | 'regular' | 'medium' | 'semiBold';

type TextAlign = 'auto' | 'left' | 'right' | 'center' | 'justify' | undefined;

interface TextProps {
  variant: TextVariants;
  text: string;
  weight: TextWeights;
  color: string;
  numberOfLines?: number;
  textAlign?: TextAlign;
  underline?: boolean;
  icon?: React.ReactNode;
  ellipsizeMode?: 'head' | 'middle' | 'tail' | 'clip';
  customStyle?: any;
}

const CustomText: React.FC<TextProps> = ({
  variant,
  text,
  weight,
  color,
  numberOfLines,
  textAlign,
  underline,
  icon: Icon,
  ellipsizeMode,
  customStyle,
}) => {
  let [fontsLoaded] = useFonts({
    Inter_300Light,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
  });

  if (!fontsLoaded) {
    return null;
  }

  const weights = {
    light: 'Inter_300Light',
    regular: 'Inter_400Regular',
    medium: 'Inter_500Medium',
    semiBold: 'Inter_600SemiBold',
  };

  const style = styles(weights[weight], color, textAlign, underline)[variant];

  return (
    <Text
      style={[style, customStyle]}
      numberOfLines={numberOfLines}
      ellipsizeMode={ellipsizeMode}>
      {Icon}
      {text}
    </Text>
  );
};

const styles = (
  weight: string,
  color: string,
  textAlign: TextAlign | undefined,
  underline: boolean | undefined,
) =>
  StyleSheet.create({
    h0: {
      fontSize: fontSizes.h1, // TODO: Add h0 font size
      fontFamily: weight,
      color,
      textAlign,
      textDecorationLine: underline ? 'underline' : 'none',
    },
    h1: {
      fontSize: fontSizes.h1,
      fontFamily: weight,
      color,
      textAlign,
      textDecorationLine: underline ? 'underline' : 'none',
    },
    'h1.5': {
      fontSize: fontSizes['h1.5'],
      fontFamily: weight,
      color,
      textAlign,
      textDecorationLine: underline ? 'underline' : 'none',
    },
    h2: {
      fontSize: fontSizes.h2,
      fontFamily: weight,
      color,
      textAlign,
      textDecorationLine: underline ? 'underline' : 'none',
    },
    'h2.5': {
      fontSize: fontSizes['h2.5'],
      fontFamily: weight,
      color,
      textAlign,
      textDecorationLine: underline ? 'underline' : 'none',
    },
    h3: {
      fontSize: fontSizes.h3,
      fontFamily: weight,
      color,
      textAlign,
      textDecorationLine: underline ? 'underline' : 'none',
    },
    h4: {
      fontSize: fontSizes.h4,
      fontFamily: weight,
      color,
      textAlign,
      textDecorationLine: underline ? 'underline' : 'none',
    },
    h5: {
      fontSize: fontSizes.h5,
      fontFamily: weight,
      color,
      textAlign,
      textDecorationLine: underline ? 'underline' : 'none',
    },
    'h5.5': {
      fontSize: fontSizes['h5.5'],
      fontFamily: weight,
      color,
      textAlign,
      textDecorationLine: underline ? 'underline' : 'none',
    },
    h6: {
      fontSize: fontSizes.h6,
      fontFamily: weight,
      color,
      textAlign,
      textDecorationLine: underline ? 'underline' : 'none',
    },
    h7: {
      fontSize: fontSizes.h7,
      fontFamily: weight,
      color,
      textAlign,
      textDecorationLine: underline ? 'underline' : 'none',
    },
    h8: {
      fontSize: fontSizes.h8,
      fontFamily: weight,
      color,
      textAlign,
      textDecorationLine: underline ? 'underline' : 'none',
    },
  });

export default CustomText;
