const alunoModel = require('../models/alunoModel');
const { parseDataNascimento, formatarAluno } = require('../utils/formatters');

const alunoController = {
  async store(req, res) {
    try {
      const dados = req.body;

      if (!dados.nome || !dados.sexo || !dados.faixa) {
        return res.status(400).json({ error: 'nome, sexo e faixa são obrigatórios.' });
      }

      const novoAluno = await alunoModel.cadastrarAlunos(dados);
      
      if (!novoAluno) {
        return res.status(400).json({ error: 'Aluno já está cadastrado.' }); 
      }

      return res.status(201).json({ message: 'Aluno cadastrado com sucesso!', aluno: novoAluno });
    } catch (err) {
      console.error('Erro ao cadastrar aluno:', err);
      return res.status(500).json({ error: 'Erro ao cadastrar aluno' });
    }
  },

  async index(req, res) {
    try {
      const alunos = await alunoModel.listarAlunos(1, 100); 
      const alunosComFoto = alunos.map(formatarAluno);
      
      return res.json(alunosComFoto);
    } catch (err) {
      console.error('Erro ao listar alunos:', err);
      res.status(500).json({ error: 'Erro ao listar alunos' });
    }
  },

  async show(req, res) {
    try {
      const { id } = req.user.id;
      const aluno = await alunoModel.buscarPorId(id);

      if (!aluno) {
        return res.status(404).json({ 
          error: 'Aluno não encontrado' 
        });
      }
      
      const alunoFormatado = formatarAluno(aluno);
      return res.json(alunoFormatado);

    } catch (err) {
      console.error('Erro ao buscar aluno por ID:', err);
      return res.status(500).json({ 
        error: 'Erro ao buscar aluno',
        detalhes: process.env.NODE_ENV === 'development' ? err.message : undefined 
      });
    }
  },
  
  async update(req, res) {
    try {  
      const { id } = req.params;
      const dadosAtualizados = { ...req.body };

      const alunoExistente = await alunoModel.buscarAlunoPorId(id, req.user.role === 'responsavel' ? req.user.id : null);

      if (!alunoExistente) {
        return res.status(403).json({ error: 'Acesso negado. Este aluno não pertence a você.' });
      }

      if (req.user.role === 'responsavel') {
        delete dadosAtualizados.nome;
        delete dadosAtualizados.faixa;
        delete dadosAtualizados.tipoFaixa;
        delete dadosAtualizados.responsavel_id;
        delete dadosAtualizados.bolsa_atleta;
        delete dadosAtualizados.dataNascimento;
        delete dadosAtualizados.sexo;
      }

      if (dadosAtualizados.altura) {
        const altura = parseInt(dadosAtualizados.altura, 10);
        if (altura < 50 || altura > 250) {
          return res.status(400).json({ error: 'Altura deve estar entre 50cm e 250cm' });
        }
      }

      if (dadosAtualizados.dataNascimento) {
        try {
          dadosAtualizados.dataNascimento = parseDataNascimento(dadosAtualizados.dataNascimento);
        } catch (error) {
          return res.status(400).json({ error: error.message });
        }
      }

      if (req.file) {
        dadosAtualizados.foto = req.file.filename;
      }

      const dadosMergeados = { ...alunoExistente, ...dadosAtualizados };
      const alunoAtualizado = await alunoModel.atualizarAluno(id, dadosMergeados);

      return res.json({
        message: `Dados de ${alunoAtualizado.nome} atualizados com sucesso`,
        aluno: formatarAluno(alunoAtualizado) 
      });
    } catch (err) {
      console.error('Erro ao atualizar aluno:', err);
      return res.status(500).json({ error: 'Erro ao atualizar aluno' });
    }
  },

  async buscarFilhosPorResponsavel(req, res) {
    try{
      const responsavelId = req.user.id;
      const filhos = await alunoModel.buscarPorResponsavel(responsavelId);

      if (!filhos || filhos.length === 0) {
        return res.status(404).json({ error: 'Nenhum aluno vinculado a este responsável.' });
      }

      return res.json(filhos);
    } catch (err) {
      console.error('Erro ao buscar filhos do responsável:', err);
      return res.status(500).json({ error: 'Erro ao buscar dados dos alunos.' });
    }
  },

  async destroy(req, res) {
    try {
      const id = req.params.id;
      const aluno = await alunoModel.buscarAlunoPorId(id);
      
      if (!aluno) {
        return res.status(404).json({ error: 'Aluno não encontrado' });
      }

      await alunoModel.excluirAluno(id);
      res.json({ message: `Aluno ${aluno.nome} deletado com sucesso` });
    } catch (err) {
      console.error('Erro ao deletar aluno:', err);
      res.status(500).json({ error: 'Erro ao deletar aluno' });
    }
  },
};

module.exports = alunoController;