import Crypto from 'react-native-quick-crypto';

export const hashValue = (value: string) => {
  return Crypto.createHash('sha256').update(value).digest('hex');
};

export const generateRandomBytes = (length: number) => {
  return Crypto.randomBytes(length);
};
