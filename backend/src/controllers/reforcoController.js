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
            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 10;
            const offset = (page - 1) * limit;

            const query = `
                SELECT r.*, a.nome as aluno_nome 
                FROM reforcos r
                JOIN alunos a ON r.aluno_id = a.id
                ORDER BY r.data_lancamento DESC
                LIMIT $1 OFFSET $2;
            `;
        
            const result = await db.query(query, [limit, offset]);
            res.json(result.rows);
        } catch (err) {     
            res.status(500).json({ error: 'Erro ao listar reforços' });   
        }
    }
};

module.exports = reforcoController;
