import axios from 'axios';
import { BASE_URL_REST } from '@env';

export const getData = async (path: string) => {
  try {
    const response = await axios.get(`${BASE_URL_REST}/${path}`);
    return response.data;
  } catch (error) {
    console.log('Get Data Error', error);
  }
};

export const postData = async (path: string, data: any) => {
  try {
    const response = await axios.post(`${BASE_URL_REST}/${path}`, data);

    if (response) {
      return response.data;
    }

    return null;
  } catch (error) {
    console.log('Post Data Error', error);
  }
};
