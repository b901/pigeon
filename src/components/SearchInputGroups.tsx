import React, { ChangeEvent } from 'react';
import { TextInput, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import { useFonts, Inter_400Regular } from '@expo-google-fonts/inter';
import normalizeSize from '~utils/normalizeSize';
import { inputFieldHeight } from '~constants/sizes';
import { colors } from '~constants/colors';
import { fontSizes } from '~constants/fonts';
import { useAnimationGroupsParams } from '~providers/AnimationParamsGroupsProvider';

interface ISearchInputGroupsProps {
  placeholder: string;
  onBlur: () => void;
  onChangeText: (event: string | ChangeEvent<Element>) => void;
  value: string;
  maxLength?: number;
}

const SearchInputGroups: React.FC<ISearchInputGroupsProps> = ({
  placeholder,
  onBlur,
  onChangeText,
  value,
  maxLength = 25,
}) => {
  const { isScrolledUp } = useAnimationGroupsParams();
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
  });

  const animatedStyles = useAnimatedStyle(() => {
    return {
      height: withTiming(isScrolledUp ? 0 : inputFieldHeight),
      opacity: withTiming(isScrolledUp ? 0 : 1),
    };
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <Animated.View style={[animatedStyles, { overflow: 'hidden' }]}>
      <TextInput
        maxLength={maxLength}
        placeholder={placeholder}
        onBlur={onBlur}
        onChangeText={onChangeText}
        value={value}
        style={styles.textInput}
        placeholderTextColor={colors.darkGray}
      />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  textInput: {
    width: '100%',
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

export default SearchInputGroups;
