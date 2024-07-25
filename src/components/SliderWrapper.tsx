import React from 'react';
import { View, Platform, StyleSheet, ViewStyle } from 'react-native';
import Slider, { SliderProps } from '@react-native-community/slider';

type SliderWrapperProps = SliderProps & {
  scaleIOS: number;
  scaleAndroid: number;
  height?: number;
};

function SliderWrapper(props: SliderWrapperProps) {
  const { scaleIOS, scaleAndroid, height, style, ...restProps } = props;

  const dynamicStyles = getDynamicStyles(scaleIOS, scaleAndroid, height);

  return (
    <View style={[styles.container, dynamicStyles.container]}>
      <View style={[styles.sliderContainer, dynamicStyles.sliderContainer]}>
        <Slider
          {...restProps}
          style={[styles.slider, dynamicStyles.slider, style]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  sliderContainer: {
    marginHorizontal: Platform.select({ ios: 10, android: 0 }),
  },
  slider: {
    flex: 1,
    alignSelf: 'center',
  },
});

const getDynamicStyles = (
  scaleIOS: number,
  scaleAndroid: number,
  height?: number,
) => {
  const scale = Platform.OS === 'ios' ? scaleIOS : scaleAndroid;
  const width =
    Platform.OS === 'ios'
      ? `${100 * (1 / scaleIOS)}%`
      : `${100 * (1 / scaleAndroid)}%`;

  return StyleSheet.create({
    container: {
      height,
    } as ViewStyle,
    sliderContainer: {
      height,
      transform: [{ scaleX: scale }, { scaleY: scale }],
    } as ViewStyle,
    slider: {
      height,
      width,
    } as ViewStyle,
  });
};

export default SliderWrapper;
