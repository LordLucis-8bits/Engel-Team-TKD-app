const express = require('express');
const router = express.Router();
const alunoController = require('../controllers/alunoController');
const auth = require('../middleware/auth');
const verificarAdmin = require('../middleware/verificarAdmin');

router.use(auth);

router.get('/', alunoController.index);
router.get('/:id', alunoController.show);
router.put('/:id', alunoController.update);

router.use(verificarAdmin);

router.post('/', alunoController.store);
router.delete('/:id', alunoController.destroy);

module.exports = router;