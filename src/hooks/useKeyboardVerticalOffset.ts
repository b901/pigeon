import { Platform } from 'react-native';

const useKeyboardVerticalOffset = () => {
  return Platform.OS === 'ios' ? 130 : 150;
};

export default useKeyboardVerticalOffset;
