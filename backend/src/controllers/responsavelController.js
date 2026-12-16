const responsavelModel = require('../models/responsavelModel');
const alunoModel = require('../models/alunoModel');
const { formatarAluno } = require('../utils/formatters');
const bcrypt = ('../')
require('dotenv').config();

const responsavelController = {
  async listarMeusFilhos(req, res) {
    try {
      const filhos = await alunoModel.buscarPorResponsavel(req.user.id);
        
      if (!filhos || filhos.length === 0) {
        return res.status(404).json({ error: 'Nenhum atleta vinculado a este responsável.' });
      }

      const filhosFormatados = filhos.map(formatarAluno);
      return res.json(filhosFormatados);
      
    } catch (err) {
      console.error('Erro ao listar filhos:', err);
      res.status(500).json({ error: 'Erro ao buscar dados dos atletas' });
    }
  },

  async show(req, res) {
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

  async index(req, res) {
    try {
        const responsaveis = await responsavelModel.listarTodos();
        return res.json(responsaveis);
    } catch (err) {
        console.error('Erro ao listar responsáveis:', err);
        return res.status(500).json({ error: 'Erro ao listar responsáveis' });
    }
  },

  async alterarSenha(req, res) {
    try {
      const { senhaAtual, novaSenha } = req.body;
      const usuarioId = req.user.id;

      const usuario = await responsavelModel.buscarPorIdComSenha(usuarioId);    
      const senhaValida = await bcrypt.compare(senhaAtual, usuario.senha);

      if (!senhaValida) {
        return res.status(400).json({ error: 'Senha atual incorreta.' });
      }
      
      const novaSenhaHash = await bcrypt.hash(novaSenha, 10);
      await responsavelModel.atualizarSenha(usuarioId, novaSenhaHash);

      return res.json({ message: 'Senha alterada com sucesso!' });
    } catch (err) {
      return res.status(500).json({ error: 'Erro ao alterar senha.' });
    }
  },

  async update(req, res) {
    try {
      const id = req.user.id;
      const { nome, email, senha } = req.body;  
      
      const atualizado = await responsavelModel.atualizar(id, { nome, email, senha });
      if (!atualizado) {
        return res.status(404).json({ error: 'Responsável não encontrado' });
      }

      return res.json(atualizado);
    } catch (err) {
      console.error('Erro ao atualizar responsável:', err);
      return res.status(500).json({ error: 'Erro ao atualizar responsável' });
    }
  },

  async buscarResponsavelPorIdAluno(req, res) {
    try {
      const { id } = req.params;
      const buscarResponsavel = await responsavelModel.buscarResponsavelPorIdAluno(id);
  
      if (!buscarResponsavel) {
        return res.status(404).json({ error: 'responsavel não encontrado' })
      }
  
      return res.json(buscarResponsavel);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: 'Erro ao buscar responsável.' });
    }
  },

  async vincularResponsavel(req, res) {
    try {
      const { aluno_id, email_pai } = req.body;

      if (!aluno_id || !email_pai) {
        return res.status(400).json({ error: 'Aluno e e-mail do pai são obrigatórios.' });
      }

      const pai = await responsavelModel.buscarPorEmail(email_pai);
      
      if (!pai) {
        return res.status(404).json({ error: 'Nenhum responsável cadastrado com este e-mail.' });
      }
 
      const aluno = await alunoModel.buscarAlunoPorId(aluno_id);

      if (aluno.responsavel_id) {
        return res.status(400).json({ error: 'Este aluno já possui um responsável vinculado.' });
      }

      const alunoAtualizado = await alunoModel.vincularResponsavel(aluno_id, pai.id);

      return res.json({ 
        message: 'Responsável vinculado com sucesso!',
        aluno: alunoAtualizado
      });

    } catch (err) {
        console.error('Erro ao vincular responsável:', err);
        res.status(500).json({ error: 'Erro ao vincular responsável' });
    }
  },

  async desvincularResponsavel(req, res) {
    try {
      const { id } = req.params; 
      const aluno = await alunoModel.buscarAlunoPorId(id);
        
      if (!aluno) {
        return res.status(404).json({ error: 'Aluno não encontrado.' });
      }

      if (!aluno.responsavel_id) {
        return res.status(400).json({ error: 'Este aluno já está sem responsável.' });
      }

      await alunoModel.desvincularResponsavel(id);

      return res.json({ message: 'Responsável desvinculado com sucesso.' });
    } catch (err) {
        console.error('Erro ao desvincular responsável:', err);
        res.status(500).json({ error: 'Erro ao desvincular responsável' });
    }
  },

  async destroy(req, res) {
    try {
      const { id } = req.params;
      const aluno = await alunoModel.buscarAlunoPorId(id);
        
      if (!aluno || !aluno.responsavel_id) {
        return res.status(400).json({ error: 'Este aluno não possui um responsável vinculado.' });
      }

      await responsavelModel.deletarResponsavel(aluno.responsavel_id);

      return res.json({ message: 'Responsável excluído com sucesso do sistema.' });
    } catch (err) {
      console.error('Erro ao deletar responsável:', err);
      res.status(500).json({ error: 'Erro ao excluir responsável' });
    }
  },
}

module.exports = responsavelController;

