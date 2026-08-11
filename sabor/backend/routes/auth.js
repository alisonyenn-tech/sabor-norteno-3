const express = require('express');
const router = express.Router();
const { register, login, perfil } = require('../controllers/authController');
const verifyToken = require('../middleware/auth');
router.post('/register', register);
router.post('/login', login);
router.get('/perfil', verifyToken, perfil);
module.exports = router;
