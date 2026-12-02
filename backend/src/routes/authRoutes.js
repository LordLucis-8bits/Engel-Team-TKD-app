const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/login', authController.login);
router.get('/validar-convite/:codigo', authController.validarConvite);
router.post('/cadastro', authController.cadastroResponsavel);

module.exports = router;