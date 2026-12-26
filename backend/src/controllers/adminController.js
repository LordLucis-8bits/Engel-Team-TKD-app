const gerarCodigoAleatorio = require('../utils/gerarCodigos');
const conviteModel = require('../models/conviteModel');
require('dotenv').config();

const adminController = {
  async gerarConvite(req, res) {
    try {
      const { aluno_id } = req.body;

      if (!aluno_id) {
        return res.status(400).json({ error: 'O ID do aluno é obrigatório.' });
      }
      
      const codigo = gerarCodigoAleatorio();
      const expiraEm = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000); 
      const adminId = req.user.id;
      const convite = await conviteModel.criarConvite(codigo, adminId, aluno_id, expiraEm);

      return res.status(201).json({
        message: 'Convite gerado com sucesso',
        convite
      });
    } catch (err) {
      console.error('Erro ao gerar convite:', err);
      res.status(500).json({ error: 'Erro ao gerar convite' });
    }
  },

  async listarConvites(req, res) {
    try {
      const convites = await conviteModel.listarConvites();
      return res.json(convites);
    } catch (err) {
      console.error('Erro ao listar convites:', err);
      res.status(500).json({ error: 'Erro ao listar convites' });
    }
  },
};

module.exports = adminController;