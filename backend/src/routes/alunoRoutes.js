const express = require('express');
const router = express.Router();
const alunoController = require('../controllers/alunoController');
const auth = require('../middleware/auth');
const upload = require('../config/uploadConfig'); 

router.use(auth);

router.get('/meus-filhos', alunoController.listarMeusFilhos);

router.get('/:id', alunoController.show);
router.put('/:id', upload.single('foto'), alunoController.update);

module.exports = router;