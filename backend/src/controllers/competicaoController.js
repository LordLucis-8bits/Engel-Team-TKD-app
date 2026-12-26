const competicaoModel = require('../models/competicaoModel');
const alunoModel = require('../models/alunoModel');

const competicoesController = {
  async store(req, res) {
    try {
      const { aluno_id, data_competicao, nome_campeonato, categoria, colocacao, pontos } = req.body;

      if (!aluno_id || !data_competicao || !nome_campeonato) {
        return res.status(400).json({ error: 'Aluno, data da competição e nome do campeonato são obrigatórios.' });
      }

      const competicao = await competicaoModel.adicionarCompeticao({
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

  async show(req, res) {
    try {
      const { id } = req.params; 
      const competicao = await competicaoModel.buscarPorId(id);
            
      if (!competicao) {
        return res.status(404).json({ error: 'Competição não encontrada' });
      }
            
      return res.json({ competicao });

    } catch (err) {
      console.error('Erro ao buscar competição:', err);
      return res.status(500).json({ error: 'Erro ao buscar competição' });
    }
  },

  async listarRanking(req, res) {
    try {
      const ano = req.query.ano || new Date().getFullYear();
      const ranking = await competicaoModel.listarRanking(Number(ano));
      return res.json(ranking);
    } catch (err) {
      console.error('Erro ao buscar ranking:', err);
      return res.status(500).json({ error: 'Erro ao carregar ranking de competições.' });
    }
  },

  async index(req, res) {
    try {
      const { id } = req.params;
      const ano = req.query.ano || new Date().getFullYear();

      if (req.user.role === 'responsavel') {
        const aluno = await alunoModel.buscarPorId(id);

        if (!aluno || aluno.responsavel_id !== req.user.id) {
          return res.status(403).json({ error: 'Acesso negado aos dados deste aluno.' });
        }
      }

      const competicoes = await competicaoModel.listarCompeticaoPorAluno(id, ano);
      return res.json({ competicoes });

    } catch (err) {
      console.error('Erro ao listar competições do aluno:', err);
      return res.status(500).json({ error: 'Erro ao buscar competições do aluno.' });
    }
  },

  async listarCompeticoes(req, res) {
    try {
        const competicoes = await competicaoModel.listarCompeticoes();
        res.json(competicoes);
    } catch (err) {
        console.error('Erro ao listar competições:', err);
        res.status(500).json({ error: 'Erro ao listar competições' });
    }
  },

  async destroy(req, res) {
    try {
      const id = req.params.id;
      const competicao = await competicaoModel.buscarPorId(id);
      
      if (!competicao) {
        return res.status(404).json({ error: 'Competição não encontrada' });
      }

      await competicaoModel.excluirCompeticao(id);
      res.json({ message: `Competição ${competicao.nome} deletada com sucesso` });
    } catch (err) {
      console.error('Erro ao deletar competição:', err);
      res.status(500).json({ error: 'Erro ao deletar competição' });
    }
  },
};

module.exports = competicoesController;
