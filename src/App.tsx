import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';
import { MantineProvider } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import { UserProvider } from '@/context/useAuth';
import { theme } from './theme';


export default function App() {
  return (
    <MantineProvider theme={theme}>
      <UserProvider>


      <Notifications />

      </UserProvider>
    </MantineProvider>
  );
}
