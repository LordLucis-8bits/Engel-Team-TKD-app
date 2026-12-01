const crypto = require('crypto');
const alunoModel = require('../models/alunoModel');
const EstatisticaModel = require('../models/estatisiticaModel');
const { formatarAluno } = require('../utils/formatters');
const conviteModel = require('../models/conviteModel');
require('dotenv').config();

function gerarCodigoAleatorio() {
  const caracteres = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const bytes = crypto.randomBytes(8);
  let codigo = '';
  for (let i = 0; i < 8; i++) {
    if (i === 4) codigo += '-';
    codigo += caracteres[bytes[i] % caracteres.length];
  }
  return codigo;
}

const adminController = {
  async index(req, res) {
    try {
      const alunos = await alunoModel.listarAlunos(1, 100); 
      const alunosComFoto = alunos.map(formatarAluno);
      return res.json(alunosComFoto);
    } catch (err) {
      console.error('Erro ao listar alunos:', err);
      res.status(500).json({ error: 'Erro ao listar alunos' });
    }
  },

  async show(req, res) {
    try {
      const id = req.params.id;
      const aluno = await alunoModel.buscarAlunoPorId(id);

      if (!aluno) { 
        return res.status(404).json({ error: 'Aluno não encontrado' });
      }
      
      res.json(formatarAluno(aluno));
    } catch (err) {
      console.error('Erro ao buscar aluno por ID:', err);
      res.status(500).json({ error: 'Erro ao buscar aluno' });
    }
  },

  async store(req, res) {
    try {
      const dados = req.body;

      if (!dados.nome || !dados.idade) {
        return res.status(400).json({ error: 'Nome e idade são obrigatórios' });
      }

      dados.foto = req.file ? req.file.filename : 'default-photo-user.png';

      const aluno = await alunoModel.cadastrarAlunos(dados);

      res.status(201).json({
        message: 'Aluno cadastrado com sucesso',
        aluno: formatarAluno(aluno)
      });
    } catch (err) {
      console.error('Erro ao cadastrar aluno:', err);
      res.status(500).json({ error: 'Erro ao cadastrar aluno', detalhes: err.message });
    }
  },

  async update(req, res) {
    try {
      const id = req.params.id;
      const dadosAtualizados = req.body;

      const alunoExistente = await alunoModel.buscarAlunoPorId(id);
      if (!alunoExistente) {
        return res.status(404).json({ error: 'Aluno não encontrado' });
      }

      if (req.file) {
        dadosAtualizados.foto = req.file.filename;
      }

      const dadosMergeados = { ...alunoExistente, ...dadosAtualizados };
      const alunoAtualizado = await alunoModel.atualizarAluno(id, dadosMergeados);

      res.json({
        message: 'Aluno atualizado com sucesso',
        aluno: formatarAluno(alunoAtualizado)
      });
    } catch (err) {
      console.error('Erro ao atualizar aluno:', err);
      res.status(500).json({ error: 'Erro ao atualizar aluno', detalhes: err.message });
    }
  },
  
  async destroy(req, res) {
    try {
      const id = req.params.id;
      const aluno = await alunoModel.buscarAlunoPorId(id);
      
      if (!aluno) {
        return res.status(404).json({ error: 'Aluno não encontrado' });
      }

      await alunoModel.excluirAluno(id);
      res.json({ message: `Aluno ${aluno.nome} deletado com sucesso` });
    } catch (err) {
      console.error('Erro ao deletar aluno:', err);
      res.status(500).json({ error: 'Erro ao deletar aluno' });
    }
  },

  async estatisticas(req, res) {
    try {
        const [totalAlunos, mediaEquipe, topFaltas] = await Promise.all([
            EstatisticaModel.buscarTotalAlunos(),
            EstatisticaModel.buscarMediaEquipe(),
            EstatisticaModel.buscarTopFaltas()
        ]);

        return res.json({
            totalAlunos,
            mediaEquipe,
            topFaltas
        });

    } catch (err) {
        console.error('Erro ao buscar estatísticas:', err);
        res.status(500).json({ error: 'Erro ao buscar estatísticas' });
    }
  },

  async gerarConvite(req, res) {
    try {
      const codigo = gerarCodigoAleatorio();
      const expiraEm = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000); //Convite expira 3 dias
      const adminId = req.user ? req.user.id : null;

      const convite = await conviteModel.criarConvite(codigo, adminId, expiraEm);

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
  }
};

module.exports = adminController;