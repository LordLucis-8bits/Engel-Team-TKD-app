const express = require('express');
const router = express.Router();
const estatisticaController = require('../controllers/estatisticaController');
const auth = require('../middleware/auth');
const verificarAdmin = require('../middleware/verificarAdmin');

router.use(auth);

router.get('/dashboard', verificarAdmin, estatisticaController.dashboardAdmin);
router.get('/aluno/:id', estatisticaController.desempenhoAluno);

module.exports = router;