const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');
const JWT_SECRET = process.env.JWT_SECRET || 'sabor_norteno_secret_2024';
const JWT_EXPIRES = process.env.JWT_EXPIRES || '7d';

const genToken = (p) => jwt.sign(p, JWT_SECRET, { expiresIn: JWT_EXPIRES });

async function register(req, res) {
  const { nombre, email, password, telefono } = req.body;
  if (!nombre || !email || !password) return res.status(400).json({ mensaje: 'Campos obligatorios faltantes.' });
  try {
    const [rows] = await pool.query('SELECT id FROM usuarios WHERE email = ?', [email]);
    if (rows.length) return res.status(409).json({ mensaje: 'Email ya registrado.' });
    const hash = await bcrypt.hash(password, 12);
    const [r] = await pool.query('INSERT INTO usuarios (nombre, email, password, telefono) VALUES (?,?,?,?)',
      [nombre.trim(), email.toLowerCase().trim(), hash, telefono || null]);
    const token = genToken({ id: r.insertId, nombre, email });
    return res.status(201).json({ mensaje: '¡Cuenta creada!', token, usuario: { id: r.insertId, nombre, email } });
  } catch (e) { console.error(e); return res.status(500).json({ mensaje: 'Error interno.' }); }
}

async function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ mensaje: 'Email y contraseña requeridos.' });
  try {
    const [rows] = await pool.query('SELECT * FROM usuarios WHERE email = ?', [email.toLowerCase().trim()]);
    if (!rows.length) return res.status(401).json({ mensaje: 'Credenciales incorrectas.' });
    const u = rows[0];
    if (!(await bcrypt.compare(password, u.password))) return res.status(401).json({ mensaje: 'Credenciales incorrectas.' });
    const token = genToken({ id: u.id, nombre: u.nombre, email: u.email });
    return res.json({ mensaje: `¡Bienvenido, ${u.nombre}!`, token, usuario: { id: u.id, nombre: u.nombre, email: u.email } });
  } catch (e) { return res.status(500).json({ mensaje: 'Error interno.' }); }
}

async function perfil(req, res) {
  const [rows] = await pool.query('SELECT id,nombre,email,telefono,created_at FROM usuarios WHERE id=?', [req.usuario.id]);
  if (!rows.length) return res.status(404).json({ mensaje: 'Usuario no encontrado.' });
  return res.json({ usuario: rows[0] });
}

module.exports = { register, login, perfil };
