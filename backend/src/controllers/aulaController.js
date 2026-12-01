const aulaModel = require('../models/aulaModel');
const presencasModel = require('../models/presencasModel');
const alunoModel = require('../models/alunoModel'); 

const aulaController = {
    async store(req, res) {
        try {
            const dados = req.body;

            if (!dados.titulo || !dados.data || !dados.horario_inicio || !dados.horario_fim) {
                return res.status(400).json({ error: 'Título, data, horário de início e horário de fim são obrigatórios' });
            }

            const aulaCriada = await aulaModel.criarAula(dados);
            return res.status(201).json({ message: 'Aula criada com sucesso', aula: aulaCriada });

        } catch (err) {
            console.error('Erro ao criar aula:', err);
            return res.status(500).json({ error: 'Erro ao criar aula' });
        }
    },

    async index(req, res) {
        try {
            const page = parseInt(req.query.page, 10) || 1;
            const limit = parseInt(req.query.limit, 10) || 10;

            const aulas = await aulaModel.listarAulas(page, limit);
            return res.json({ aulas });
        
        } catch (err) {
            console.error('Erro ao listar aulas:', err);
            return res.status(500).json({ error: 'Erro ao listar aulas' }); 
        }
    },

    async show(req, res) {
        try {
            const { id } = req.params; 
            const aula = await aulaModel.buscarPorId(id);
            
            if (!aula) {
                return res.status(404).json({ error: 'Aula não encontrada' });
            }
            
            return res.json({ aula });

        } catch (err) {
            console.error('Erro ao buscar aula:', err);
            return res.status(500).json({ error: 'Erro ao buscar aula' });
        }
    },

    async destroy(req, res) {
        try {
            const { id } = req.params;
            const aulaExistente = await aulaModel.buscarPorId(id);

            if (!aulaExistente) {
                return res.status(404).json({ error: 'Aula não encontrada' });
            }

            const aula = await aulaModel.excluirAula(id);
            return res.json({ message: 'Aula excluída com sucesso', aula });
        
        } catch (err) {
            console.error('Erro ao excluir aula:', err);
            return res.status(500).json({ error: 'Erro ao apagar a aula' }); 
        }
    },

    async listarAlunosDaAula(req, res) {
        try {
            const { id } = req.params; 
            const aula = await aulaModel.buscarPorId(id);

            if (!aula) {
                return res.status(404).json({ error: 'Aula não encontrada' });
            }

            const alunos = await aulaModel.BuscarAlunosPorAulas(aula.tipo_faixa);
            return res.json({ alunos });

        } catch (err) {
            console.error('Erro ao listar alunos da aula:', err);
            return res.status(500).json({ error: 'Erro ao listar alunos da aula' });
        }
    },

    async registrarPresenca(req, res) {
        try {
            const { id } = req.params;
            const { aluno_id, presente } = req.body;

            if (!aluno_id || presente === undefined) {
                return res.status(400).json({ error: 'aluno_id e presente são obrigatórios' });
            }

            const presenca = await presencasModel.registrarPresenca(id, aluno_id, presente);
            return res.json({ message: 'Presença registrada', presenca });

        } catch (err) {
            console.error('Erro ao registrar presença:', err);
            return res.status(500).json({ error: 'Erro ao registrar presença' });
        }
    },

    async buscarPresencasDaAula(req, res) {
        try {
            const { id } = req.params; 
            const presencas = await presencasModel.buscarPresencasDaAula(id);
            return res.json({ presencas }); // Padronizado como objeto

        } catch (err) {
            console.error('Erro ao buscar presenças:', err);
            return res.status(500).json({ error: 'Erro ao buscar presenças' });
        }
    },

    async resumoAluno(req, res) {
        try {
            const { id } = req.params; 
            const responsavelId = req.user.role === 'responsavel' ? req.user.id : null;
            const aluno = await alunoModel.buscarAlunoPorId(id, responsavelId);
            
            if (!aluno) {  
                return res.status(403).json({ error: 'Acesso negado ou aluno não encontrado' });
            }

            const resumo = await presencasModel.ResumoPresencaAluno(id);
            return res.json(resumo);

        } catch (err) {  
            console.error('Erro ao buscar resumo de presença:', err);      
            return res.status(500).json({ error: 'Erro ao buscar resumo' });
        }
    }
};

module.exports = aulaController;
