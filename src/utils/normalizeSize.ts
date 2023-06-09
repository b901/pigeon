import { Dimensions } from 'react-native';

// Retrieve initial screen's width
let screenWidth = Dimensions.get('window').width;

// Retrieve initial screen's height
let screenHeight = Dimensions.get('window').height;

const normalizeSize = (size: number): number => {
  if (screenWidth < 350) {
    // small devices
    return size * 0.8;
  } else if (screenWidth >= 350 && screenWidth < 600) {
    // medium devices
    return size;
  } else if (screenWidth >= 600 && screenWidth < 1200) {
    // large devices (tablets, large phones)
    return size * 1.25;
  } else {
    // extra large devices (large tablets)
    return size * 1.5;
  }
};

export default normalizeSize;
