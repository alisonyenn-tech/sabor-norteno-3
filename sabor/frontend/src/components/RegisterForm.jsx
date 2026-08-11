import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './AuthForms.css';

export default function RegisterForm({ setPage }) {
  const { login } = useAuth();
  const [form, setForm]       = useState({ nombre:'', email:'', password:'', confirmar:'', telefono:'' });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm(p=>({...p,[e.target.name]:e.target.value}));
    setError('');
  }

  function validate() {
    if(!form.nombre.trim())       return 'El nombre es obligatorio.';
    if(!form.email.trim())        return 'El email es obligatorio.';
    if(form.password.length<6)    return 'Mínimo 6 caracteres en la contraseña.';
    if(form.password!==form.confirmar) return 'Las contraseñas no coinciden.';
    return null;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const err = validate();
    if(err){ setError(err); return; }
    setLoading(true);
    try {
      const { data } = await axios.post('/api/auth/register',
        { nombre:form.nombre, email:form.email, password:form.password, telefono:form.telefono });
      login(data); setPage('home');
    } catch(err) {
      setError(err.response?.data?.mensaje||'Error al registrarse.');
    } finally { setLoading(false); }
  }

  return (
    <div className="af-wrapper anim-fade-up">
      <div className="af-card sn-card">
        <div className="af-header">
          <div className="gold-line"/>
          <h1 className="section-heading">Crear cuenta</h1>
          <p className="section-sub">Únete y reserva tu mesa favorita</p>
        </div>
        {error && <div className="sn-alert sn-alert-error">{error}</div>}
        <form onSubmit={handleSubmit} noValidate>
          <div className="sn-form-group">
            <label className="sn-label">Nombre completo</label>
            <input name="nombre" type="text" className="sn-input"
              placeholder="Juan Pérez" value={form.nombre} onChange={handleChange} autoComplete="name"/>
          </div>
          <div className="sn-form-group">
            <label className="sn-label">Correo electrónico</label>
            <input name="email" type="email" className="sn-input"
              placeholder="tu@correo.com" value={form.email} onChange={handleChange} autoComplete="email"/>
          </div>
          <div className="sn-form-group">
            <label className="sn-label">Teléfono <span style={{color:'var(--muted)',fontWeight:400,textTransform:'none',letterSpacing:0}}>(opcional)</span></label>
            <input name="telefono" type="tel" className="sn-input"
              placeholder="+51 999 000 000" value={form.telefono} onChange={handleChange}/>
          </div>
          <div className="sn-grid-2">
            <div className="sn-form-group">
              <label className="sn-label">Contraseña</label>
              <input name="password" type="password" className="sn-input"
                placeholder="••••••••" value={form.password} onChange={handleChange} autoComplete="new-password"/>
            </div>
            <div className="sn-form-group">
              <label className="sn-label">Confirmar</label>
              <input name="confirmar" type="password" className="sn-input"
                placeholder="••••••••" value={form.confirmar} onChange={handleChange} autoComplete="new-password"/>
            </div>
          </div>
          <button type="submit" className="btn-sn btn-gold btn-full btn-lg" disabled={loading}>
            {loading ? <><span className="sn-spinner"/>Registrando...</> : 'Crear mi cuenta'}
          </button>
        </form>
        <div className="sn-divider">o</div>
        <p className="af-footer">
          ¿Ya tienes cuenta?{' '}
          <button className="af-link" onClick={()=>setPage('login')}>Inicia sesión</button>
        </p>
      </div>
    </div>
  );
}
