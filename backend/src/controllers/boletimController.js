const boletimModel = require('../models/boletimModel');
const alunoModel = require('../models/alunoModel');
const { formatarBoletim } = require('../utils/formatters');

const boletimController = {
    async store(req, res) {
        try {
            const { aluno_id, notas } = req.body;

            if (!aluno_id || !notas || notas.length === 0) {           
                return res.status(400).json({ error: 'Aluno e notas são obrigatórios' });
            }
        
            const aluno = await alunoModel.buscarAlunoPorId(aluno_id, req.user.id);
        
            if (!aluno) { 
                return res.status(403).json({ error: 'Acesso negado.' });
            }
        
            const foto_boletim = req.file ? req.file.filename : null;

            const boletins = await boletimModel.acrescentarBoletins({           
                aluno_id,          
                foto_boletim,
                notas 
            });
        
            res.status(201).json({          
                message: 'Boletim cadastrado com sucesso',                  
                boletins: boletins.map(formatarBoletim) 
            }); 

        } catch (err) {
            console.error(err);
            res.status(500).json({ error: 'Erro ao salvar boletim' });
        }
    },
    
    async show(req, res) {
        try {
            const boletim = await boletimModel.buscarPorId(req.params.id);
        
            if (!boletim) {
                return res.status(404).json({ error: 'Boletim não encontrado' });
            }

            if (req.user.role === 'responsavel') {

                const aluno = await alunoModel.buscarAlunoPorId(boletim.aluno_id, req.user.id);
        
                if (!aluno) { 
                    return res.status(403).json({ error: 'Acesso negado. Este boletim não é do seu filho.' });
                }
            }

            return res.json(boletim);

        } catch (err) {
            console.error(err);
            res.status(500).json({ error: 'Erro ao buscar boletins' });
        }
    },

    async index(req, res) {
        try{
            const { aluno_id } = req.params;
            const aluno = await alunoModel.buscarAlunoPorId(aluno_id, req.user.role === 'responsavel' ? req.user.id : null);
        
            if (!aluno) {
                return res.status(403).json({ error: 'Acesso negado.' });
            }
        
            const boletins = await boletimModel.listarPorAluno(aluno_id)
            const boletinsFormatados = boletins.map(formatarBoletim);
            
            return res.json(boletinsFormatados);

        } catch (err) {  
            console.error(err);
            res.status(500).json({ error: 'Erro ao listar boletins' }); 
        }
    }
};

module.exports = boletimController;