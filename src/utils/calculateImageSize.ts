import { Dimensions } from 'react-native';

export const calculateImageSize = (baseSize = 175, screenPercentage = 0.45) => {
  const screenWidth = Dimensions.get('window').width;
  const imageSize = screenWidth * screenPercentage;
  return Math.min(imageSize, baseSize);
};
