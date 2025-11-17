import axios from 'axios';
import { HandlerError } from '../helpers/HandlerError';
import UserProfileToken from '@/models/UserProfileToken';

const api = 'https://dummyjson.com/';


export const loginAPI = async (username: string, password: string) => {
  try {
    const response = await axios.post<UserProfileToken>(`${api}/auth/login`, {
      username,
      password,
    });
    return response;
  } catch (e) {
    HandlerError(e);
  }
};
