const responsavelModel = require('../models/responsavelModel');
const { formatarAluno } = require('../utils/formatters');
require('dotenv').config();

const responsavelController = {
  async buscarPorId(req, res) {
    try {
      const { id } = req.user.id;
      const responsavel = await responsavelModel.buscarPorId(id);

      if (!responsavel) {
        return res.status(404).json({ 
          error: 'Responsável não encontrado' 
        });
      }
      
      const responsavelFormatado = formatarAluno(responsavel);
      return res.json(responsavelFormatado);

    } catch (err) {
      console.error('Erro ao buscar responsável por ID:', err);
      return res.status(500).json({ 
        error: 'Erro ao buscar responsável',
        detalhes: process.env.NODE_ENV === 'development' ? err.message : undefined 
      });
    }
  },

  async update(req, res) {
    try {
      const id = req.user.id;
      const { nome, email } = req.body;  
      
      const atualizado = await responsavelModel.atualizar(id, { nome, email });
      if (!atualizado) {
        return res.status(404).json({ error: 'Responsável não encontrado' });
      }
      
      return res.json(atualizado);
    } catch (err) {
      console.error('Erro ao atualizar responsável:', err);
      return res.status(500).json({ error: 'Erro ao atualizar responsável' });
    }
  }
}

module.exports = responsavelController;

