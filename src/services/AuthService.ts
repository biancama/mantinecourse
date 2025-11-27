import axios from 'axios';
import UserProfileToken from '@/models/UserProfileToken';
import { HandlerError } from '../helpers/HandlerError';


const api = 'https://dummyjson.com/';


export const loginAPI = async (username: string, password: string) => {
  try {
    return await axios.post<UserProfileToken>(`${api}/auth/login`, {
      username,
      password,
    });
  } catch (e) {
    HandlerError(e);
  }
};

export const signupAPI = async (email: string, username: string, password: string) => {
    try {
        console.log(`registered ${  email}`);
        return await axios.post<UserProfileToken>(`${api}/auth/login`, {
            username,
            password,
        });
    } catch (e) {
        HandlerError(e);
    }
};
