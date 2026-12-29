const express = require('express');
const router = express.Router();
const alunoController = require('../controllers/alunoController');
const auth = require('../middleware/auth');
const verificarAdmin = require('../middleware/verificarAdmin');
const verificarProfessor = require('../middleware/verificarProfessor');

router.use(auth);

router.get('/:id', alunoController.show);
router.put('/:id', alunoController.update);

router.use(verificarProfessor);

router.get('/', alunoController.index);

router.use(verificarAdmin);

router.post('/', alunoController.store);
router.delete('/:id', alunoController.destroy);

module.exports = router;