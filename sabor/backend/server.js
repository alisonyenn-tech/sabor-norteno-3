require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:3000', credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/reservas', require('./routes/reservas'));
app.get('/', (_req, res) => res.json({ mensaje: 'API El Sabor NORTEÑO v2 ✅' }));
app.use((_req, res) => res.status(404).json({ mensaje: 'Ruta no encontrada.' }));
app.use((err, _req, res, _next) => { console.error(err); res.status(500).json({ mensaje: 'Error interno.' }); });
app.listen(PORT, () => console.log(`🚀 Servidor en http://localhost:${PORT}`));
