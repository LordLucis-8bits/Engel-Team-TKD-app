const boletimModel = require('../models/boletimModel');
const alunoModel = require('../models/alunoModel');
const { formatarBoletim } = require('../utils/formatters');

const PERIODOS_VALIDOS = ['1º Semestre', '2º Semestre'];

const boletimController = {
    async store(req, res) {
        try {       
            const { aluno_id, periodo, media_geral, faltas_escolares, ano_escolar, escola } = req.body;  
            const foto_boletim = req.file ? req.file.filename : null;

            if (!aluno_id || !periodo || !ano_escolar || !escola || media_geral === null || media_geral === '') {      
                return res.status(400).json({ error: 'tais campos são obrigatórios.' });          
            }
      
            if (!PERIODOS_VALIDOS.includes(periodo)) {
                return res.status(400).json({ error: 'Período inválido. Escolha 1º Semestre ou 2º Semestre.' });
            }

            if (Number(media_geral) < 0 || Number(media_geral) > 10) {
                return res.status(400).json({ error: 'A média geral deve estar entre 0 e 10.' });
            }
      
            const jaExiste = await boletimModel.verificarBoletimExistente(aluno_id, periodo);
            if (jaExiste) {
                return res.status(400).json({ 
                    error: `O boletim do ${periodo} deste ano já foi enviado para este aluno.` 
                });
            }

            const boletim = await boletimModel.cadastrarBoletim({
                aluno_id,
                periodo,
                media_geral,
                faltas_escolares,
                ano_escolar,
                escola,
                foto_boletim
            });

            return res.status(201).json({
                message: 'Boletim enviado com sucesso!',
                boletim
            });
            
        } catch (err) {
            console.error('Erro ao cadastrar boletim:', err);
            return res.status(500).json({ error: 'Erro interno ao salvar boletim.' });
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
    },
};

module.exports = boletimController;