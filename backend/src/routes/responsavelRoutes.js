const express = require('express');
const router = express.Router();
const responsavelController = require('../controllers/responsavelController');
const auth = require('../middleware/auth');
const verificarAdmin = require('../middleware/verificarAdmin');

router.use(auth);

router.put('/alterar-senha', responsavelController.alterarSenha);
router.get('/meus-filhos', responsavelController.listarMeusFilhos);

router.use(verificarAdmin);

router.get('/alunos/:id/responsavel', responsavelController.buscarResponsavelPorIdAluno);
router.patch('/alunos/:id/desvincular', responsavelController.desvincularResponsavel);
router.post('/alunos/:id/vincular', responsavelController.vincularResponsavel);

router.get('/', responsavelController.index);
router.get('/:id', responsavelController.show); 
router.put('/:id', responsavelController.update);
router.delete('/:id', responsavelController.destroy); 

module.exports = router;