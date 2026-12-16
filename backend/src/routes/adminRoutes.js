const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const responsavelController = require('../controllers/responsavelController');
const auth = require('../middleware/auth');
const verificarAdmin = require('../middleware/verificarAdmin');

router.use(auth);
router.use(verificarAdmin);

router.post('/gerar-convite', adminController.gerarConvite);
router.get('/listar-convites', adminController.listarConvites);

module.exports = router;