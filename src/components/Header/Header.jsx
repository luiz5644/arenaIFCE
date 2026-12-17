import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Button from '../common/Button/Button.jsx';
import logoArenaSunset from '../../assets/logo-arena-sunset.png';
import './Header.css';

function Header() {
  const [menuAberto, setMenuAberto] = useState(false);
  const { pathname } = useLocation();

  function fecharMenu() {
    setMenuAberto(false);
  }

  function linkAtivo(destino) {
    return pathname === destino;
  }

  const linksNavegacao = [
    { to: '/', rotulo: 'Início' },
    { to: '/clima', rotulo: 'Clima & Jogos' },
    { to: '/cadastro', rotulo: 'Cadastro' },
  ];

  return (
    <header className="header-principal" id="inicio">
      <div className="header-container">
        <Link
          className="header-marca"
          to="/"
          onClick={fecharMenu}
          aria-label="Arena Sunset - Início"
        >
          <img className="header-logo" src={logoArenaSunset} alt="" />
          <span className="header-identidade">
            <strong>Arena Sunset</strong>
            <small>BEACH SPORTS</small>
          </span>
        </Link>

        <nav
          id="navegacao-principal"
          className={`header-navegacao ${menuAberto ? 'header-navegacao--aberta' : ''}`}
          aria-label="Navegação principal"
        >
          {linksNavegacao.map(({ to, rotulo }) => (
            <Link
              key={to}
              to={to}
              className={linkAtivo(to) ? 'header-link--ativo' : ''}
              onClick={fecharMenu}
            >
              {rotulo}
            </Link>
          ))}
        </nav>

        <div className="header-acoes">
          <button
            className="header-menu-botao"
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
        </div>
      </div>
    </header>
  );
}

export default Header;
