import React, { createContext, useContext, useState, useCallback } from 'react';
import axios from 'axios';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(() => {
    try { const s = localStorage.getItem('sn_usuario'); return s ? JSON.parse(s) : null; }
    catch { return null; }
  });
  const [token, setToken] = useState(() => localStorage.getItem('sn_token') || null);

  const login = useCallback((data) => {
    localStorage.setItem('sn_token', data.token);
    localStorage.setItem('sn_usuario', JSON.stringify(data.usuario));
    setToken(data.token); setUsuario(data.usuario);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('sn_token'); localStorage.removeItem('sn_usuario');
    setToken(null); setUsuario(null);
  }, []);

  const api = useCallback(() => {
    const i = axios.create({ baseURL: '/api' });
    if (token) i.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    return i;
  }, [token]);

  return (
    <AuthContext.Provider value={{ usuario, token, login, logout, api }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth fuera de AuthProvider');
  return ctx;
}
