import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './AuthForms.css';

export default function LoginForm({ setPage }) {
  const { login } = useAuth();
  const [form, setForm]       = useState({ email:'', password:'' });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm(p=>({...p,[e.target.name]:e.target.value}));
    setError('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if(!form.email||!form.password){ setError('Completa todos los campos.'); return; }
    setLoading(true);
    try {
      const { data } = await axios.post('/api/auth/login', form);
      login(data); setPage('home');
    } catch(err) {
      setError(err.response?.data?.mensaje||'Error al iniciar sesión.');
    } finally { setLoading(false); }
  }

  return (
    <div className="af-wrapper anim-fade-up">
      <div className="af-card sn-card">
        <div className="af-header">
          <div className="gold-line"/>
          <h1 className="section-heading">Bienvenido</h1>
          <p className="section-sub">Ingresa para gestionar tus reservas</p>
        </div>
        {error && <div className="sn-alert sn-alert-error">{error}</div>}
        <form onSubmit={handleSubmit} noValidate>
          <div className="sn-form-group">
            <label className="sn-label">Correo electrónico</label>
            <input name="email" type="email" className="sn-input"
              placeholder="tu@correo.com" value={form.email} onChange={handleChange} autoComplete="email"/>
          </div>
          <div className="sn-form-group">
            <label className="sn-label">Contraseña</label>
            <input name="password" type="password" className="sn-input"
              placeholder="••••••••" value={form.password} onChange={handleChange} autoComplete="current-password"/>
          </div>
          <button type="submit" className="btn-sn btn-gold btn-full btn-lg" disabled={loading}>
            {loading ? <><span className="sn-spinner"/>Ingresando...</> : 'Iniciar Sesión'}
          </button>
        </form>
        <div className="sn-divider">o</div>
        <p className="af-footer">
          ¿No tienes cuenta?{' '}
          <button className="af-link" onClick={()=>setPage('register')}>Regístrate aquí</button>
        </p>
      </div>
    </div>
  );
}
