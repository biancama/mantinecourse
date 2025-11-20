import {describe, expect, test, jest} from '@jest/globals';
import axios, { AxiosResponse } from 'axios';
import UserProfileToken from "../../src/models/UserProfileToken"
import {loginAPI} from "../../src/services/AuthService"

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;
describe('LoginAPI return access token and a refresh token', () => {
  //const mockedAxios = axios as jest.MockedFunction<typeof axios>;
    test('should return access token if no access token is set', async () => {
        //const asyncMock = jest.fn<() => Promise<number>>().mockResolvedValue(43);
      mockedAxios.post.mockResolvedValue({
      data:{
        "id": 1,
          "username": "emilys",
          "email": "emily.johnson@x.dummyjson.com",
          "firstName": "Emily",
          "lastName": "Johnson",
          "gender": "female",
          "image": "https://dummyjson.com/icon/emilys/128",
          "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...", // JWT accessToken (for backward compatibility) in response and cookies
          "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." // refreshToken in response and cookies
      }
    });
      /*
      mockedAxios.post.mockReturnValue (Promise.resolve({
        "id": 1,
        "username": "emilys",
        "email": "emily.johnson@x.dummyjson.com",
        "firstName": "Emily",
        "lastName": "Johnson",
        "gender": "female",
        "image": "https://dummyjson.com/icon/emilys/128",
        "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...", // JWT accessToken (for backward compatibility) in response and cookies
        "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." // refreshToken in response and cookies
      }));
      */
      const res = await loginAPI("test", "test")
      const expectedUser:UserProfileToken = {id: 1, username: "emilys", email: "emily.johnson@x.dummyjson.com", firstName: "Emily", lastName: "Johnson", gender:"female", image: "https://dummyjson.com/icon/emilys/128", accessToken:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...", refreshToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."}

      expect(res?.data).toEqual(expectedUser)
    })
});
