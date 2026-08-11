import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar          from './components/Navbar';
import Footer          from './components/Footer';
import HomePage        from './pages/HomePage';
import LoginForm       from './components/LoginForm';
import RegisterForm    from './components/RegisterForm';
import ReservasPage    from './pages/ReservasPage';
import MisReservasPage from './pages/MisReservasPage';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/global.css';

function AppContent() {
  const [page, setPage] = useState('home');
  const { usuario } = useAuth();

  function navigate(p) {
    const protegidas = ['reservar','mis-reservas'];
    if (protegidas.includes(p) && !usuario) setPage('login');
    else setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderPage() {
    switch(page) {
      case 'login':        return <LoginForm    setPage={navigate}/>;
      case 'register':     return <RegisterForm setPage={navigate}/>;
      case 'reservar':     return usuario ? <ReservasPage/>    : <LoginForm setPage={navigate}/>;
      case 'mis-reservas': return usuario ? <MisReservasPage/> : <LoginForm setPage={navigate}/>;
      default:             return <HomePage     setPage={navigate}/>;
    }
  }

  return (
    <div style={{ display:'flex', flexDirection:'column', minHeight:'100vh' }}>
      <Navbar page={page} setPage={navigate}/>
      <div style={{ flex:1 }}>{renderPage()}</div>
      <Footer/>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent/>
    </AuthProvider>
  );
}
