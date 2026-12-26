const express = require('express');
const router = express.Router();
const competicaoController = require('../controllers/competicaoController');
const auth = require('../middleware/auth');
const verificarAdmin = require('../middleware/verificarAdmin');

router.use(auth);

router.get('/listarCompeticoes', verificarAdmin, competicaoController.listarCompeticoes);
router.get('/ranking', competicaoController.listarRanking);
router.get('/aluno/:id', competicaoController.index); 

router.use(verificarAdmin);

router.post('/', competicaoController.store);
router.delete('/:id', competicaoController.destroy);
router.get('/:id', competicaoController.show);

module.exports = router;
