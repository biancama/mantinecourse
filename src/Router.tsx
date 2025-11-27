import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { HomePage } from './pages/Home.page';
import App from '@/App';
import ProtectedRoute from '@/ProtectedRoute';

const router = createBrowserRouter([
  {
    element: <App />,
    path: '/',
    children: [
      { path: "",
        element: <ProtectedRoute><HomePage /></ProtectedRoute> },
      // { path: "login", element: <LoginPage /> },
      // { path: "register", element: <RegisterPage /> },
    ]
  },
]);

export function Router() {
  return <RouterProvider router={router} />;
}
