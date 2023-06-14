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

type TextVariants = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'h7' | 'h8';

type TextWeights = 'light' | 'regular' | 'medium' | 'semiBold';

interface TextProps {
  variant: TextVariants;
  text: string;
  weight: TextWeights;
  color: string;
  numberOfLines?: number;
}

const CustomText: React.FC<TextProps> = ({
  variant,
  text,
  weight,
  color,
  numberOfLines,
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

  const style = styles(weights[weight], color)[variant];
  return (
    <Text style={style} numberOfLines={numberOfLines}>
      {text}
    </Text>
  );
};

const styles = (weight: string, color: string) =>
  StyleSheet.create({
    h1: { fontSize: fontSizes.h1, fontFamily: weight, color },
    h2: { fontSize: fontSizes.h2, fontFamily: weight, color },
    h3: { fontSize: fontSizes.h3, fontFamily: weight, color },
    h4: { fontSize: fontSizes.h4, fontFamily: weight, color },
    h5: { fontSize: fontSizes.h5, fontFamily: weight, color },
    h6: { fontSize: fontSizes.h6, fontFamily: weight, color },
    h7: { fontSize: fontSizes.h7, fontFamily: weight, color },
    h8: { fontSize: fontSizes.h8, fontFamily: weight, color },
  });

export default CustomText;
