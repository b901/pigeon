import AsyncStorage from '@react-native-async-storage/async-storage';
import { atob, btoa } from 'react-native-quick-base64';
import Keychain from 'react-native-keychain';
import { ASYNC_STORAGE_KEYS } from '~constants/keys.ts';

export const getData = async (key: string) => {
  try {
    const item = await AsyncStorage.getItem(key);
    if (item) {
      return JSON.parse(item);
    }
    return null;
  } catch (error) {
    console.error(error);
  }
};

export const setData = async (key: string, value: any) => {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(error);
  }
};

export const removeData = async (key: string) => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.error(error);
  }
};

export const secureSetData = async (key: string, value: any, options?: any) => {
  try {
    let storedValue;

    if (value instanceof Uint8Array) {
      // Convert the Uint8Array to a base64 string
      storedValue = btoa(String.fromCharCode(...value));
    } else {
      storedValue = typeof value === 'string' ? value : JSON.stringify(value);
    }

    await Keychain.setGenericPassword(key, storedValue, options);
  } catch (error) {
    console.error(error);
  }
};

export const secureGetData = async (key: string, service: string) => {
  try {
    const credentials = await Keychain.getGenericPassword({ service });

    if (credentials && credentials.username === key) {
      if (key === ASYNC_STORAGE_KEYS.MASTER_KEY) {
        return new Uint8Array(
          atob(credentials.password)
            .split('')
            .map(ch => ch.charCodeAt(0)),
        );
      } else if (key === ASYNC_STORAGE_KEYS.PIN) {
        return credentials.password;
      }
    }

    return null;
  } catch (error) {
    console.error(error);
  }
};
