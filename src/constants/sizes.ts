import { Platform } from 'react-native';
import normalizeSize from '~utils/normalizeSize';

export const footerHeight =
  Platform.OS === 'ios' ? normalizeSize(100) : normalizeSize(80);
export const headerHeight =
  Platform.OS === 'ios' ? normalizeSize(100) : normalizeSize(80);
export const inputFieldHeight = normalizeSize(50);
