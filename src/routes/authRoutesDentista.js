const express = require('express');
const {login, loginDentista} = require('../controllers/authControllerDentista');


const router = express.Router();
// Ruta para iniciar sesion
router.post('/loginDentista', loginDentista);


module.exports = router;