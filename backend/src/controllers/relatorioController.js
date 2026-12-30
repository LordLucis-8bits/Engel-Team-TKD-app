const db = require('../config/db');
const estatisticaModel = require('../models/estatisticaModel');
const competicaoModel = require('../models/competicaoModel');

const relatorioController = {
  async gerarDossieEquipe(req, res) {
    try {
      const ano = req.query.ano || new Date().getFullYear();

      const totalAlunos = await estatisticaModel.buscarTotalAlunos();
      const rendimento = await estatisticaModel.buscarMediaAnualPorAluno(ano);
      const resumoCompeticoes = await competicaoModel.resumoCompeticoesEquipe(ano);

      return res.json({
        totalAlunos,
        rendimento,
        resumoCompeticoes 
      });
    } catch (err) {
      res.status(500).json({ error: 'Erro ao gerar dossiê da equipe.' });
    }
  },

  async gerarDossieAluno(req, res) {
    try {
      const { id } = req.params;
      const ano = req.query.ano || new Date().getFullYear();
      const alunoQuery = await db.query('SELECT * FROM alunos WHERE id = $1', [id]);
      
      if (alunoQuery.rows.length === 0) return res.status(404).json({ error: 'Aluno não encontrado' });
      
      const aluno = alunoQuery.rows[0];

      const boletimQuery = await db.query(`
        SELECT escola, ano_escolar FROM boletins 
        WHERE aluno_id = $1 
        ORDER BY created_at DESC 
        LIMIT 1`,
        [id]
      );
      
      const boletim = boletimQuery.rows[0] || {};
      
      const estatisticas = await estatisticaModel.buscarDadosGraficoAluno(id, ano);
      const treinoQuery = await db.query(`
        SELECT 
        COUNT(*) as total_aulas,
        SUM(CASE WHEN presente = true THEN 1 ELSE 0 END) as presencas,
        SUM(CASE WHEN presente = false THEN 1 ELSE 0 END) as faltas
        FROM presencas WHERE aluno_id = $1
      `, [id]);
            
      const treinos = treinoQuery.rows[0];
      const porcentagemTreino = treinos.total_aulas > 0 
      ? Math.round((treinos.presencas / treinos.total_aulas) * 100) : 100;

      const reforcoQuery = await db.query('SELECT * FROM reforcos WHERE aluno_id = $1 ORDER BY data_lancamento DESC LIMIT 1', [id]);
      const reforco = reforcoQuery.rows[0] || null;

      const competicoes = await competicaoModel.listarCompeticaoPorAluno(id, ano);

      const dossie = {
        aluno: { 
          nome: aluno.nome,
          faixa: aluno.faixa,
          categoria: aluno.categoria,
          escola: boletim.escola || 'Não informada',     
          ano_escolar: boletim.ano_escolar || 'Não informado'
        },

        escola: {
          media_final: estatisticas.mediaAnual || 0,
          tendencia: estatisticas.tendencia || 'sem_dados',  
          diferenca: estatisticas.diferenca || 0                
        },
                
        treinos: {     
          porcentagem: porcentagemTreino,
          faltas: parseInt(treinos.faltas || 0)
        },
                
        reforco: {
          materia: reforco?.materia || 'Geral',
          evolucao: reforco?.evolucao || 'Nenhum lançamento no período.'
        },
        
        competicoes: {
          total: competicoes.length,
          historico: competicoes
        }
      };
      
      return res.json(dossie);
    } catch (err) {
      console.error('Erro ao gerar relatório:', err);
      return res.status(500).json({ error: 'Erro ao gerar relatório' });
    }
  } 
};

module.exports = relatorioController;