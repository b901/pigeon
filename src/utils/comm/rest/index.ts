import axios from 'axios';
import { BASE_URL_REST } from '@env';
import { ErrorCodes, ErrorMessages } from '~utils/errors/ErrorCodes';
import CustomError from '~utils/errors/CustomError';

export const getData = async (path: string) => {
  try {
    const response = await axios.get(`${BASE_URL_REST}/${path}`);

    return response.data;
  } catch (error) {
    console.error(ErrorMessages[ErrorCodes.GET_DATA_ERROR], error);
    throw new CustomError(ErrorCodes.GET_DATA_ERROR);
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
    console.error(ErrorMessages[ErrorCodes.POST_DATA_ERROR], error);
    throw new CustomError(ErrorCodes.POST_DATA_ERROR);
  }
};
