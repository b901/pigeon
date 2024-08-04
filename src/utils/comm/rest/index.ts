import axios from 'axios';
import { BASE_URL } from '@env';

export const getData = async (path: string) => {
  try {
<<<<<<< HEAD
    // TODO: Need to put into .env
    const response = await axios.get(`http://10.0.0.238:3000/${path}`);
=======
    const response = await axios.get(`${BASE_URL}/${path}`);
>>>>>>> 1e3824449414be4d93ba4b0aa143831c03d5129f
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
