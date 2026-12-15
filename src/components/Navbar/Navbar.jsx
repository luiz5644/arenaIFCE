import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Button from '../common/Button/Button.jsx';
import logoArenaSunset from '../../assets/logo-arena-sunset.png';
import usuarioIcone from '../../assets/icone-usuario.svg';
import './Navbar.css';

function Navbar() {
  const [menuAberto, setMenuAberto] = useState(false);
  const { pathname, hash } = useLocation();

  const naPaginaInicial = pathname === '/';

  const itemAtivo = {
    inicio: naPaginaInicial && hash === '',
    modalidades: naPaginaInicial && hash === '#modalidades',
    estrutura: naPaginaInicial && hash === '#estrutura',
    clima: pathname === '/clima',
    cadastro: pathname === '/cadastro',
  };

  function classeLink(ativo) {
    return `navbar-link${ativo ? ' navbar-link--ativo' : ''}`;
  }

  function fecharMenu() {
    setMenuAberto(false);
  }

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link className="navbar-marca" to="/" aria-label="Arena Sunset - Início" onClick={fecharMenu}>
          <img className="navbar-logo" src={logoArenaSunset} alt="" />
          <span className="navbar-identidade">
            <strong>Arena Sunset</strong>
            <small>BEACH SPORTS</small>
          </span>
        </Link>

        <nav
          id="navegacao-principal"
          className={`navbar-navegacao ${menuAberto ? 'navbar-navegacao--aberta' : ''}`}
          aria-label="Navegação principal"
        >
          <Link
            to="/"
            className={classeLink(itemAtivo.inicio)}
            aria-current={itemAtivo.inicio ? 'page' : undefined}
            onClick={fecharMenu}
          >
            Início
          </Link>
          <Link
            to="/#modalidades"
            className={classeLink(itemAtivo.modalidades)}
            aria-current={itemAtivo.modalidades ? 'location' : undefined}
            onClick={fecharMenu}
          >
            Modalidades
          </Link>
          <Link
            to="/#estrutura"
            className={classeLink(itemAtivo.estrutura)}
            aria-current={itemAtivo.estrutura ? 'location' : undefined}
            onClick={fecharMenu}
          >
            Estrutura
          </Link>
          <Link
            to="/clima"
            className={classeLink(itemAtivo.clima)}
            aria-current={itemAtivo.clima ? 'page' : undefined}
            onClick={fecharMenu}
          >
            Clima
          </Link>
          <Link
            to="/cadastro"
            className={classeLink(itemAtivo.cadastro)}
            aria-current={itemAtivo.cadastro ? 'page' : undefined}
            onClick={fecharMenu}
          >
            Cadastro
          </Link>
        </nav>

        <div className="navbar-acoes">
          <button
            className="navbar-menu-botao"
            type="button"
            aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuAberto}
            aria-controls="navegacao-principal"
            onClick={() => setMenuAberto((estadoAtual) => !estadoAtual)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {menuAberto ? (
                <>
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="18" y1="6" x2="6" y2="18" />
                </>
              ) : (
                <>
                  <line x1="4" y1="6" x2="20" y2="6" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="18" x2="20" y2="18" />
                </>
              )}
            </svg>
          </button>
          <Button to="/cadastro" variante="primario" onClick={fecharMenu}>
            Cadastrar
          </Button>
          <span className="navbar-usuario" aria-hidden="true">
            <img src={usuarioIcone} alt="" />
          </span>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
