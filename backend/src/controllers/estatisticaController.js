const EstatisticaModel = require('../models/estatisiticaModel');
const alunoModel = require('../models/alunoModel');

const estatisticaController = {
  async dashboardAdmin(req, res) {
    try {
      const ano = req.query.ano || new Date().getFullYear();

      const [totalAlunos, mediaEquipe, topFaltas, rendimentoAnual] = await Promise.all([
        EstatisticaModel.buscarTotalAlunos(),
        EstatisticaModel.buscarMediaEquipe(ano),
        EstatisticaModel.buscarTopFaltas(),
        EstatisticaModel.buscarMediaAnualPorAluno(ano)
      ]);

      return res.json({
        totalAlunos,
        mediaEquipe,
        topFaltas,
        rendimentoAnual
      });
    } catch (err) {
      console.error('Erro ao buscar estatísticas do admin:', err);
      return res.status(500).json({ error: 'Erro ao buscar estatísticas gerais' });
    }
  },

  async desempenhoAluno(req, res) {
    try {
      const { alunoId } = req.params;
      const ano = req.query.ano || new Date().getFullYear();

      // Se for responsável, valida se o aluno pertence a ele
      if (req.user.role === 'responsavel') {
        const aluno = await alunoModel.buscarAlunoPorId(alunoId);
        if (!aluno || aluno.responsavel_id !== req.user.id) {
          return res.status(403).json({ error: 'Acesso negado aos dados deste aluno.' });
        }
      }

      const dadosGrafico = await EstatisticaModel.buscarDadosGraficoAluno(alunoId, ano);
      return res.json(dadosGrafico);
    } catch (err) {
      console.error('Erro ao buscar desempenho do aluno:', err);
      return res.status(500).json({ error: 'Erro ao buscar desempenho do aluno' });
    }
  },
};

module.exports = estatisticaController;
