const express = require('express');
const router = express.Router();
const estatisticaController = require('../controllers/estatisticaController');
const auth = require('../middleware/auth');
const verificarAdmin = require('../middleware/verificarAdmin');

router.use(auth);

router.get('/geral', verificarAdmin, estatisticaController.dashboardAdmin);
router.get('/aluno/:alunoId', estatisticaController.desempenhoAluno);

module.exports = router;
