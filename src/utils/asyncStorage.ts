import AsyncStorage from '@react-native-async-storage/async-storage';
import { atob, btoa } from 'react-native-quick-base64';
import Keychain from 'react-native-keychain';
import { ASYNC_STORAGE_KEYS } from '~constants/keys';
import { ErrorCodes, ErrorMessages } from '~utils/errors/ErrorCodes';
import CustomError from '~utils/errors/CustomError';

export const getData = async (key: string) => {
  try {
    const item = await AsyncStorage.getItem(key);

    if (item) {
      return JSON.parse(item);
    }

    return null;
  } catch (error) {
    console.error(ErrorMessages[ErrorCodes.ASYNC_STORAGE_GET_ERROR], error);
    throw new CustomError(ErrorCodes.ASYNC_STORAGE_GET_ERROR);
  }
};

export const setData = async (key: string, value: any) => {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(ErrorMessages[ErrorCodes.ASYNC_STORAGE_SET_ERROR], error);
    throw new CustomError(ErrorCodes.ASYNC_STORAGE_SET_ERROR);
  }
};

export const removeData = async (key: string) => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.error(ErrorMessages[ErrorCodes.ASYNC_STORAGE_DELETE_ERROR], error);
    throw new CustomError(ErrorCodes.ASYNC_STORAGE_DELETE_ERROR);
  }
};

export const secureSetData = async (key: string, value: any, options?: any) => {
  try {
    let storedValue;

    if (value instanceof Uint8Array) {
      storedValue = btoa(String.fromCharCode(...value));
    } else {
      storedValue = typeof value === 'string' ? value : JSON.stringify(value);
    }

    await Keychain.setGenericPassword(key, storedValue, options);
  } catch (error) {
    console.error(
      ErrorMessages[ErrorCodes.ASYNC_STORAGE_SECURE_SET_ERROR],
      error,
    );
    throw new CustomError(ErrorCodes.ASYNC_STORAGE_SECURE_SET_ERROR);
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
  } catch (error) {
    console.error(
      ErrorMessages[ErrorCodes.ASYNC_STORAGE_SECURE_GET_ERROR],
      error,
    );
    throw new CustomError(ErrorCodes.ASYNC_STORAGE_SECURE_GET_ERROR);
  }
};
