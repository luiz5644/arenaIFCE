import { useState } from 'react';
import Button from '../common/Button/Button.jsx';
import logoArenaSunset from '../../assets/logo-arena-sunset.png';
import usuarioIcone from '../../assets/icone-usuario.svg';
import './Header.css';

function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

  function fecharMenu() {
    setMenuAberto(false);
  }

  return (
    <header className="header-principal" id="inicio">
      <div className="header-container">
        <a className="header-marca" href="#inicio" aria-label="Arena Sunset - Início">
          <img className="header-logo" src={logoArenaSunset} alt="" />
          <span className="header-identidade">
            <strong>Arena Sunset</strong>
            <small>BEACH SPORTS</small>
          </span>
        </a>

        <nav
          id="navegacao-principal"
          className={`header-navegacao ${menuAberto ? 'header-navegacao--aberta' : ''}`}
          aria-label="Navegação principal"
        >
          <a href="#inicio" onClick={fecharMenu}>Início</a>
          <a href="#modalidades" onClick={fecharMenu}>Modalidades</a>
          <a href="#estrutura" onClick={fecharMenu}>Estrutura</a>
          <a href="#cadastro" onClick={fecharMenu}>Cadastro</a>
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
          <Button href="#cadastro" variante="primario">Cadastrar</Button>
          <span className="header-usuario" aria-hidden="true">
            <img src={usuarioIcone} alt="" />
          </span>
        </div>
      </div>
    </header>
  );
}

export default Header;
