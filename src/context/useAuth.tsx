import React, { createContext, useEffect, useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { notifications } from '@mantine/notifications';
import UserProfile from '@/models/UserProfile';
import { loginAPI, signupAPI } from '@/services/AuthService';


type UserContextType = {
  user: UserProfile | null,
  token: string | null,
  refreshToken: string | null,
  registerUser : (email: string, username: string, password: string) => void,
  loginUser : (username: string, password: string) => void,
  logoutUser : () => void,
  isAuthenticated: () => boolean,
}


type Props = {children : React.ReactNode};
const UserContext = createContext<UserContextType>({} as UserContextType);

export const UserProvider = ({ children }: Props) => {
  const navigate = useNavigate();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [refreshToken, setRefreshToken] = useState<string | null>(null);
  const [isReady, setIsReady] = useState<boolean>(false);


  useEffect(() => {
    const user = localStorage.getItem('user');
    const accessToken = localStorage.getItem('accessToken');
    const refreshToken = localStorage.getItem('refreshToken');
    if (user && accessToken && refreshToken) {
      setUser(JSON.parse(user));
      setToken(accessToken);
      setRefreshToken(refreshToken);
    }
    setIsReady(true);
  }, []);

  const registerUser = async (email: string, username: string, password: string) => {
    await signupAPI(email, username, password)
      .then((res) => {
        if (res) {
          localStorage.setItem('accessToken', res.data.accessToken);
          localStorage.setItem('refreshToken', res.data.refreshToken);
          const userObj: UserProfile = {
            id: res.data.id,
            username: res.data.username,
            email: res.data.email,
            firstName: res.data.firstName,
            lastName: res.data.lastName,
            gender: res.data.gender,
            image: res.data.image,
          };
          localStorage.setItem('user', JSON.stringify(userObj));
          setToken(res.data.accessToken);
          setRefreshToken(res.data.refreshToken);
          setUser(userObj);
          notifications.show({
            title: 'Success',
            message: 'Login Success!',
          });
          navigate('/');
        }
      })
      .catch((err) => {
        notifications.show({
          content: 'Red',
          title: 'Error',
          message: `Error ${err.message}`,
        });
      });
  }

  const loginUser = async (username: string, password: string) => {
    await loginAPI(username, password)
      .then((res) => {
        if (res) {
          localStorage.setItem('accessToken', res.data.accessToken);
          localStorage.setItem('refreshToken', res.data.refreshToken);
          const userObj: UserProfile = {
            id: res.data.id,
            username: res.data.username,
            email: res.data.email,
            firstName: res.data.firstName,
            lastName: res.data.lastName,
            gender: res.data.gender,
            image: res.data.image,
          };
          localStorage.setItem('user', JSON.stringify(userObj));
          setToken(res.data.accessToken);
          setRefreshToken(res.data.refreshToken);
          setUser(userObj);
          notifications.show({
            title: 'Success',
            message: 'Login Success!',
          });
          navigate('/');

        }
      })
      .catch((err) => {
        notifications.show({
          content: 'Red',
          title: 'Error',
          message: `Error ${err.message}`,
        });
      });
  }

  const isAuthenticated = () => !!user;

  const logoutUser =  () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
    setRefreshToken(null);
    navigate('/login');
  }
  return (
    <UserContext.Provider value={{user, token, refreshToken,  registerUser, loginUser,  isAuthenticated, logoutUser }} >
      {isReady ? children : null}
      <Outlet />
    </UserContext.Provider>
  );


};
export const useAuth = () => React.useContext(UserContext);
