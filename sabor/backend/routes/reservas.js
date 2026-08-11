const express = require('express');
const router = express.Router();
const { getReservas, crearReserva, cancelarReserva, getDisponibilidad } = require('../controllers/reservasController');
const verifyToken = require('../middleware/auth');
router.get('/disponibilidad', getDisponibilidad);
router.get('/', verifyToken, getReservas);
router.post('/', verifyToken, crearReserva);
router.delete('/:id', verifyToken, cancelarReserva);
module.exports = router;
