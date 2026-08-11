import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export default function Navbar({ page, setPage }) {
  const { usuario, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled]  = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function nav(p) { setPage(p); setMenuOpen(false); }

  function handleLogout() { logout(); setPage('home'); setMenuOpen(false); }

  return (
    <header className={`sn-navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="sn-navbar-inner sn-container">
        <button className="sn-logo" onClick={() => nav('home')}>
          <span className="sn-logo-icon">🍽</span>
          <span className="sn-logo-text">
            El Sabor <strong>NORTEÑO</strong>
          </span>
        </button>

        <nav className="sn-nav-links">
          <button className={`sn-nav-link ${page==='home'?'active':''}`} onClick={() => nav('home')}>Inicio</button>
          <button className="sn-nav-link" onClick={() => nav('home')}>Menú</button>
          {usuario ? (
            <>
              <button className={`sn-nav-link ${page==='reservar'?'active':''}`} onClick={() => nav('reservar')}>Nueva Reserva</button>
              <button className={`sn-nav-link ${page==='mis-reservas'?'active':''}`} onClick={() => nav('mis-reservas')}>Mis Reservas</button>
              <span className="sn-nav-user">
                <span className="sn-avatar">{usuario.nombre.charAt(0).toUpperCase()}</span>
                {usuario.nombre.split(' ')[0]}
              </span>
              <button className="btn-sn btn-outline-gold btn-sm" onClick={handleLogout}>Salir</button>
            </>
          ) : (
            <>
              <button className={`sn-nav-link ${page==='login'?'active':''}`} onClick={() => nav('login')}>Ingresar</button>
              <button className="btn-sn btn-gold btn-sm" onClick={() => nav('register')}>Reservar</button>
            </>
          )}
        </nav>

        <button className={`sn-hamburger ${menuOpen?'open':''}`} onClick={() => setMenuOpen(v=>!v)} aria-label="Menú">
          <span/><span/><span/>
        </button>
      </div>

      {menuOpen && (
        <div className="sn-mobile-menu">
          <button className="sn-mob-link" onClick={() => nav('home')}>Inicio</button>
          <button className="sn-mob-link" onClick={() => nav('home')}>Menú</button>
          {usuario ? (
            <>
              <button className="sn-mob-link" onClick={() => nav('reservar')}>Nueva Reserva</button>
              <button className="sn-mob-link" onClick={() => nav('mis-reservas')}>Mis Reservas</button>
              <button className="sn-mob-link sn-mob-logout" onClick={handleLogout}>Cerrar sesión</button>
            </>
          ) : (
            <>
              <button className="sn-mob-link" onClick={() => nav('login')}>Ingresar</button>
              <button className="sn-mob-link" onClick={() => nav('register')}>Crear cuenta</button>
            </>
          )}
        </div>
      )}
    </header>
  );
}
