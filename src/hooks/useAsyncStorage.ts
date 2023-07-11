import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Keychain from 'react-native-keychain';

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
      await Keychain.setGenericPassword(key, JSON.stringify(value), options);
    } catch (error) {
      console.error(error);
    }
  };

  const secureGetData = async (key: string, service: string) => {
    try {
      const credentials = await Keychain.getGenericPassword({ service });
      if (credentials && credentials.username === key) {
        return JSON.parse(credentials.password);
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
