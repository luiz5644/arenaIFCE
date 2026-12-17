import { createBrowserRouter, Navigate } from 'react-router-dom';
import App from '../App.jsx';
import HomePage from '../pages/HomePage.jsx';
import CadastroPage from '../pages/CadastroPage.jsx';
import ClimaPage from '../pages/ClimaPage.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'cadastro',
        element: <CadastroPage />,
      },
      {
        path: 'clima',
        element: <ClimaPage />,
      },
      {
        path: '*',
        element: <Navigate to="/" replace />,
      },
    ],
  },
]);

export default router;
