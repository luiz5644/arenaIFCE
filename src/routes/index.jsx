import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout.jsx';
import Home from '../pages/Home/Home.jsx';
import Cadastro from '../pages/Cadastro/Cadastro.jsx';
import Clima from '../pages/Clima/Clima.jsx';
import NaoEncontrado from '../pages/NaoEncontrado/NaoEncontrado.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'cadastro', element: <Cadastro /> },
      { path: 'clima', element: <Clima /> },
      { path: '*', element: <NaoEncontrado /> },
    ],
  },
]);

export default router;
