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
            const responsavelId = req.user.role === 'responsavel' ? req.user.id : null;

            const aluno = await alunoModel.buscarAlunoPorId(id, responsavelId);
            if (!aluno) {
                return res.status(403).json({ error: 'Acesso negado. Este aluno não pertence a você.' });
            }

            const lista = await reforcoModel.listarPorAluno(id);
            return res.json({ lista });

        } catch (err) {
            console.error('Erro ao listar reforço:', err);
            return res.status(500).json({ error: 'Erro ao listar reforço', detalhes: err.message });
        }
    }
};

module.exports = reforcoController;
