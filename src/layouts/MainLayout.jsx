import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar.jsx';
import Footer from '../components/Footer/Footer.jsx';
import ScrollToHash from '../components/ScrollToHash/ScrollToHash.jsx';
import './MainLayout.css';

function MainLayout() {
  return (
    <div className="app-container">
      <Navbar />
      <ScrollToHash />

      <main className="app-main" id="conteudo">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default MainLayout;
