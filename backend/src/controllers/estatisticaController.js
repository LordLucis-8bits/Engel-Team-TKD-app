const estatisticaModel = require('../models/estatisticaModel');
const alunoModel = require('../models/alunoModel'); 

const estatisticaController = {
    async dashboardAdmin(req, res) {
        try {
            const ano = req.query.ano || new Date().getFullYear();
    
            const [totalAlunos, evolucaoEquipe, rendimentoAnual] = await Promise.all([
                estatisticaModel.buscarTotalAlunos(),
                estatisticaModel.buscarEvolucaoSemestralEquipe(ano),
                estatisticaModel.buscarMediaAnualPorAluno(ano)
            ]);

            return res.json({
                totalAlunos,
                evolucaoEquipe, 
                rendimentoAnual 
            });
        } catch (err) {
            console.error('Erro ao buscar dashboard admin:', err);
            return res.status(500).json({ error: 'Erro ao buscar estatísticas gerais' });
        }
    },

    async desempenhoAluno(req, res) {
        try {
            const { id } = req.params; 
            const ano = req.query.ano || new Date().getFullYear();

            const aluno = await alunoModel.buscarAlunoPorId(id, req.user.role === 'responsavel' ? req.user.id : null);
            
            if (!aluno) {
                return res.status(403).json({ error: 'Acesso negado. Aluno não encontrado ou não pertence a você.' });
            }

            const dados = await EstatisticaModel.buscarDadosGraficoAluno(id, ano);
            
            return res.json({
                aluno_nome: aluno.nome,
                ...dados
            });
        } catch (err) {
            console.error('Erro ao buscar desempenho do aluno:', err);
            return res.status(500).json({ error: 'Erro ao buscar desempenho individual' });
        }
    }
};

module.exports = estatisticaController;