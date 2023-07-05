import AsyncStorage from '@react-native-async-storage/async-storage';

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

  return {
    getData,
    setData,
    removeData,
  };
};
