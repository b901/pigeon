import { useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import changeNavigationBarColor from 'react-native-navigation-bar-color';
import { colors } from '~constants/colors';

const useChangeAndroidNavBarColor = (color: string = colors.darkestBlue) => {
  const changeColor = async (newColor: any) => {
    try {
      await changeNavigationBarColor(newColor);
    } catch (e) {
      console.log(e);
    }
  };

  useFocusEffect(
    useCallback(() => {
      changeColor(color);

      // Return the cleanup function
      return () => {
        changeColor(colors.white); // replace 'defaultColor' with the color you want
      };
    }, [color]),
  );
};

export default useChangeAndroidNavBarColor;
