import {describe, expect, test, jest} from '@jest/globals';
import axios from 'axios';
import UserProfileToken from "../../src/models/UserProfileToken"
import {loginAPI} from "../../src/services/AuthService"


describe('LoginAPI return access token and a refresh token', () => {

  jest.mock("axios");
  const mockedAxios = axios as jest.Mocked<typeof axios>;
    test('should return access token if no access token is set', async () => {
      mockedAxios.post.mockResolvedValue({

        "id": 1,
        "username": "emilys",
        "email": "emily.johnson@x.dummyjson.com",
        "firstName": "Emily",
        "lastName": "Johnson",
        "gender": "female",
        "image": "https://dummyjson.com/icon/emilys/128",
        "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...", // JWT accessToken (for backward compatibility) in response and cookies
        "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." // refreshToken in response and cookies
      })
      const res = await loginAPI("test", "test")
      expect(res?.data).toEqual(
        UserProfileToken(1, "emilys", "emily.johnson@x.dummyjson.com", "Emily", "Johnson", "female", "https://dummyjson.com/icon/emilys/128", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...")
      )
    })
});
