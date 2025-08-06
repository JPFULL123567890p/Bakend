const express = require('express');
const router = express.Router();

// Importar controladores correctamente
const dentistaController = require('../controllers/dentistaController');
const authControllerDentista = require('../controllers/authControllerDentista');

// Rutas para registro y login
router.post('/register', dentistaController.registerDentista);
router.post('/login', authControllerDentista.loginDentista);

module.exports = router;
