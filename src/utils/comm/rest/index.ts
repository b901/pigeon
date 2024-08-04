import axios from 'axios';
import { BASE_URL } from '@env';

export const getData = async (path: string) => {
  try {
    // TODO: Need to put into .env
    const response = await axios.get(`http://10.0.0.238:3000/${path}`);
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
