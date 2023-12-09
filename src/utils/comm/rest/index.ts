import axios from 'axios';

export const getData = async (path: string) => {
  try {
    const response = await axios.get(`http://192.168.1.196:3000/${path}`);
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const postData = async (path: string, data: any) => {
  try {
    const response = await axios.post(
      `http://192.168.1.196:3000/${path}`,
      data,
    );
    return response.data;
  } catch (error) {
    console.error(error);
  }
};
