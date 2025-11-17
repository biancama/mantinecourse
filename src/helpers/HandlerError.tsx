import axios from 'axios';
import { notifications } from '@mantine/notifications';

export const HandlerError = (error: any) => {
  if (axios.isAxiosError(error)) {
    const err = error.response;
    if (Array.isArray(err?.data.errors)) {
      for (const key in err?.data.errors) {
        notifications.show({
          color: 'red',
          title: err?.data.errors[key],
          message: err.data.message
        });
      }
    } else if (typeof err?.data?.errors === 'object') {
      for (const key in err?.data?.errors) {
        notifications.show({
          color: 'red',
          title: err?.data.errors[key],
          message: err.data.message
        });
      }
    } else if (err?.data) {
      notifications.show({
        color: 'red',
        title: err?.data,
        message: err.data
      });
    } else if (err?.status === 401) {
      notifications.show({
        title: 'Login',
        message: 'please login',
      });
      window.history.pushState({}, "LoginPage",'/login');
    } else if (err) {
      notifications.show({
        color: 'red',
        title: 'Error',
        message: err.data,
      });
    }
  }
}
