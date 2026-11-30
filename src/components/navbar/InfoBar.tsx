import { useEffect, useRef, useState } from 'react';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { profile } from '../../data/portfolio';
import './InfoBar.css';

const navigation = [
  { label: 'Destaques', href: '#experience' },
  { label: 'Projetos', href: '#projects' },
  { label: 'Sobre', href: '#about' },
  { label: 'Contato', href: '#contact' },
];

const InfoBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a className="wordmark" href="#home" aria-label="Pedro Rodrigues, início">
          <span className="wordmark-letter" aria-hidden="true">P</span>
          <svg className="wordmark-stroke" viewBox="0 0 40 8" aria-hidden="true" focusable="false">
            <path d="M3 5C12 2 24 2 37 4" pathLength="1" />
          </svg>
        </a>
        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
        <nav
          id="main-navigation"
          className={`navigation ${menuOpen ? 'is-open' : ''}`.trim()}
          aria-label="Navegação principal"
        >
          {navigation.map(({ label, href }) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a href={profile.resume} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}>
            Currículo
          </a>
        </nav>
      </div>
    </header>
  );
};

export default InfoBar;
