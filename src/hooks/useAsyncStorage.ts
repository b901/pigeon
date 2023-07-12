import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Keychain from 'react-native-keychain';
import { atob, btoa } from 'react-native-quick-base64';

export const useAsyncStorage = () => {
  const getData = async (key: string) => {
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

  const setData = async (key: string, value: any) => {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(error);
    }
  };

  const removeData = async (key: string) => {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error(error);
    }
  };

  const secureSetData = async (key: string, value: any, options?: any) => {
    try {
      let storedValue;

      if (value instanceof Uint8Array) {
        // Convert the Uint8Array to a base64 string
        storedValue = btoa(String.fromCharCode(...value));
      } else {
        // Assume the value is a string and store it directly
        storedValue = value;
      }

      await Keychain.setGenericPassword(key, storedValue, options);
    } catch (error) {
      console.error(error);
    }
  };

  const secureGetData = async (key: string, service: string) => {
    try {
      const credentials = await Keychain.getGenericPassword({ service });

      if (credentials && credentials.username === key) {
        let retrievedValue;

        try {
          // Try to parse the value as a base64-encoded Uint8Array
          retrievedValue = new Uint8Array(
            atob(credentials.password)
              .split('')
              .map(ch => ch.charCodeAt(0)),
          );
        } catch (e) {
          // If parsing fails, assume the value is a string
          retrievedValue = credentials.password;
        }

        return retrievedValue;
      }

      return null;
    } catch (error) {
      console.error(error);
    }
  };

  return {
    getData,
    setData,
    removeData,
    secureSetData,
    secureGetData,
  };
};
