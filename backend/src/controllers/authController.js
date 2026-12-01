const responsavelModel = require('../models/responsavelModel');
const alunoModel = require('../models/alunoModel');
const conviteModel = require('../models/conviteModel');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const authController = {
  async validarConvite(req, res) {
    try {
      const { codigo } = req.params;
      const convite = await conviteModel.buscarConviteValido(codigo);

      if (!convite) {
        return res.status(400).json({ valido: false, error: 'Código inválido, expirado ou já utilizado.' });
      }

      return res.json({ valido: true });
    } catch (err) {
      console.error('Erro ao validar convite:', err);
      return res.status(500).json({ error: 'Erro ao validar código de convite' });
    }
  },

  async cadastroResponsavel(req, res) {
    try {
      const { 
        codigo, 
        nome_pai, 
        email_pai, 
        senha_pai,
        aluno //o objeto aluno deve conter os dados do aluno a ser cadastrado
      } = req.body;

      if (!codigo || !nome_pai || !email_pai || !senha_pai) {  
        return res.status(400).json({ error: 'Preencha o código, os dados do responsável e o nome do aluno.' }); 
      }

      if (!aluno.nome || !aluno.dataNascimento || !aluno.sexo) {
        return res.status(400).json({ error: 'Preencha os dados obrigatórios do aluno (nome, data de nascimento e sexo).' });
      }

      if (senha_pai.length < 6) {
        return res.status(400).json({ error: 'A senha deve ter pelo menos 6 caracteres.' });
      }

      const convite = await conviteModel.buscarConviteValido(codigo);
      if (!convite) {
        return res.status(400).json({ error: 'Código de convite inválido, expirado ou já utilizado.' });
      }

      const emailEmUso = await responsavelModel.buscarPorEmail(email_pai);
      if (emailEmUso) {
        return res.status(400).json({ error: 'Este e-mail já está em uso.' });
      }

      const senhaHash = await bcrypt.hash(senha_pai, 10);

      //Cadastro do responsável
      const novoResponsavel = await responsavelModel.cadastrar({    
        nome: nome_pai,      
        email: email_pai,        
        senha: senhaHash,        
        role: 'responsavel'
      });

      //Cadastra o aluno vinculado ao responsável
      const novoAluno = await alunoModel.cadastrarAlunos({
        ...aluno, 
        responsavel_id: novoResponsavel.id
      });

      //Marca o convite como usado para não ser reutilizado
      await conviteModel.marcarComoUsado(convite.id, novoResponsavel.id);

      const token = jwt.sign(
        { id: novoResponsavel.id, role: 'responsavel' },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
      );

      return res.status(201).json({ 
        message: 'Cadastro realizado com sucesso!',        
        token,
        role: 'responsavel',
        aluno_id: novoAluno.id, 
        nome_responsavel: novoResponsavel.nome
      });

    } catch (err) { 
      console.error('Erro no cadastro do responsável:', err);   
      return res.status(500).json({ error: 'Erro ao realizar cadastro' });
    }
  },
    
  async login(req, res) {
    try {
      const { email, senha } = req.body;

      if (!email || !senha) {
        return res.status(400).json({ 
          error: 'Email e senha são obrigatórios' 
        });
      }

      const usuario = await responsavelModel.buscarPorEmail(email);

      if (!usuario) {
        return res.status(401).json({ 
          error: 'Email inválido' 
        });
      }

      const senhaValida = await bcrypt.compare(senha, usuario.senha);

      if (!senhaValida) {
        return res.status(401).json({ error: 'Senha inválida' });
      }

      const token = jwt.sign(
        { id: usuario.id, role: usuario.role },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
      );

      return res.json({
        message: 'Login bem-sucedido',
        token,
        usuario: {
          id: usuario.id,
          nome: usuario.nome,
          role: usuario.role
        }
      });

    } catch (err) {
      console.error('Erro no login do usuario:', err);
      return res.status(500).json({ 
        error: 'Erro ao fazer login',
        detalhes: process.env.NODE_ENV === 'development' ? err.message : undefined 
      });
    }
  }
};

module.exports = authController;
