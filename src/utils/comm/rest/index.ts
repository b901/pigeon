import axios from 'axios';
import { BASE_URL } from '@env';

export const getData = async (path: string) => {
  try {
    const response = await axios.get(`${BASE_URL}/${path}`);
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const postData = async (path: string, data: any) => {
  try {
    const response = await axios.post(`${BASE_URL}/${path}`, data);

    if (response) {
      return response.data;
    }

    return null;
  } catch (error) {
    console.error(error);
  }
};
