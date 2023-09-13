import { Dimensions } from 'react-native';

const normalizeSize = (size: number): number => {
  const screenWidth = Dimensions.get('window').width;

  if (screenWidth < 320) {
    // small devices
    return size * 0.8;
  } else if (screenWidth >= 320 && screenWidth < 480) {
    // medium devices
    return size;
  } else if (screenWidth >= 480 && screenWidth < 720) {
    // large devices (tablets, large phones)
    return size * 1.25;
  } else {
    // extra large devices (large tablets)
    return size * 1.5;
  }
};

export default normalizeSize;
