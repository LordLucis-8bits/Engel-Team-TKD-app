const express = require('express');
const router = express.Router();
const relatorioController = require('../controllers/relatorioController');
const auth = require('../middleware/auth');
const verificarAdmin = require('../middleware/verificarAdmin');

router.use(auth);
router.use(verificarAdmin);

router.get('/aluno/:id', relatorioController.gerarDossieAluno);
router.get('/equipe', relatorioController.gerarDossieEquipe);

module.exports = router;