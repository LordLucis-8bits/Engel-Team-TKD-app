const reforcoModel = require('../models/reforcoModel');
const alunoModel = require('../models/alunoModel');

const reforcoController = {
    async store(req, res) {
        try {
            const { aluno_id, materia, evolucao } = req.body;

            if (!aluno_id || !materia || !evolucao) {           
                return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
            }

            const reforco = await reforcoModel.adicionarReforco({
                aluno_id,
                materia,
                professor_id: req.user.id,
                evolucao
            });

            return res.status(201).json({ message: 'Reforço criado com sucesso!', reforco });
        } catch (err) {
            console.error('Erro ao criar reforço:', err);
            return res.status(500).json({ error: 'Erro ao criar reforço', detalhes: err.message });
        }
    },

    async index(req, res) {
        try {
            const { id } = req.params; 
            const reforcos = await reforcoModel.listarPorAluno(id);

            const aluno = await alunoModel.buscarPorId(id, req.user.role === 'responsavel' ? req.user.id : null);
            if (!aluno) {
                return res.status(403).json({ error: 'Acesso negado.' });
            }
        
            return res.json(reforcos); 
        } catch (err) {  
            console.error('Erro ao listar reforços:', err);
            return res.status(500).json({ error: 'Erro ao listar reforços' });
        }
    },

    async destroy(req, res) {
        try {
            const { id } = req.params
            const reforcoExistente = await reforcoModel.buscarPorId(id);

            if (!reforcoExistente) {
                return res.status(404).json({ error: 'Aula de reforço não encontrada' });
            }

            const reforco = await reforcoModel.excluirReforco(id);
            return res.json({ message: 'Aula de reforço excluída com sucesso', reforco });
        } catch (err) {
            console.error('Erro ao excluir aula de reforço:', err);
            return res.status(500).json({ error: 'Erro ao apagar a aula de reforço' });
        }
    }
};

module.exports = reforcoController;
