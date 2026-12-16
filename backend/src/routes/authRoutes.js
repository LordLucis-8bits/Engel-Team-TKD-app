const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const auth = require('../middleware/auth');

router.post('/login', authController.login);
router.get('/validar-convite/:codigo', authController.validarConvite);
router.post('/cadastro', authController.cadastroResponsavel);

router.use(auth);

router.get('/me', authController.me);

module.exports = router;