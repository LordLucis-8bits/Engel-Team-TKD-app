const alunoModel = require('../models/alunoModel');
const EstatisticaModel = require('../models/estatisiticaModel');
const presencasModel = require('../models/presencasModel');
const reforcoModel = require('../models/reforcoModel');
const competicaoModel = require('../models/competicaoModel');

const relatorioController = {
  async dossieAnualAluno(req, res) {
    try {
      const { alunoId } = req.params;
      const ano = req.query.ano || new Date().getFullYear();

      const aluno = await alunoModel.buscarAlunoPorId(alunoId);
      if (!aluno) {
        return res.status(404).json({ error: 'Aluno não encontrado.' });
      }

      const [desempenhoEscolar, resumoPresenca, reforcos] = await Promise.all([
        EstatisticaModel.buscarDadosGraficoAluno(alunoId, ano),
        presencasModel.ResumoPresencaAluno(alunoId),
        reforcoModel.listarPorAlunos(alunoId)
      ]);

      return res.json({
        ano,
        geradoEm: new Date().toLocaleDateString('pt-BR'),
        aluno,
        desempenhoEscolar,
        resumoPresenca,
        reforcos,
        competicaoModel,
      });
    } catch (err) {
      console.error('Erro ao consolidar relatório:', err);
      return res.status(500).json({ error: 'Erro ao gerar dados do relatório.' });
    }
  }
};

module.exports = relatorioController;
