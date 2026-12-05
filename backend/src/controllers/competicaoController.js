const competicaoModel = require('../models/competicaoModel');
const alunoModel = require('../models/alunoModel');

const competicoesController = {
  async store(req, res) {
    try {
      const { aluno_id, data_competicao, nome_campeonato, categoria, colocacao, pontos } = req.body;

      if (!aluno_id || !data_competicao || !nome_campeonato) {
        return res.status(400).json({ error: 'Aluno, data da competição e nome do campeonato são obrigatórios.' });
      }

      const competicao = await competicaoModel.registrarCompeticao({
        aluno_id,
        data_competicao,
        nome_campeonato,
        categoria,
        colocacao,
        pontos
      });
      return res.status(201).json({
        message: 'Competição registrada com sucesso!',
        competicao
      });
    } catch (err) {
      console.error('Erro ao registrar competição:', err);
      return res.status(500).json({ error: 'Erro ao registrar competição.' });
    }
  },

  async listarRanking(req, res) {
    try {
      const ano = req.query.ano || new Date().getFullYear();
      const ranking = await competicaoModel.listarRanking(ano);
      return res.json({ ano, ranking });
    } catch (err) {
      console.error('Erro ao buscar ranking:', err);
      return res.status(500).json({ error: 'Erro ao carregar ranking de competições.' });
    }
  },

  async index(req, res) {
    try {
      const { alunoId } = req.params;
      const ano = req.query.ano || new Date().getFullYear();

      if (req.user.role === 'responsavel') {
        const aluno = await alunoModel.buscarAlunoPorId(alunoId);
        if (!aluno || aluno.responsavel_id !== req.user.id) {
          return res.status(403).json({ error: 'Acesso negado aos dados deste aluno.' });
        }
      }

      const competicoes = await competicaoModel.listarCompeticaoPorAluno(alunoId, ano);
      return res.json({ competicoes });
    } catch (err) {
      console.error('Erro ao listar competições do aluno:', err);
      return res.status(500).json({ error: 'Erro ao buscar competições do aluno.' });
    }
  }
};

module.exports = competicoesController;
