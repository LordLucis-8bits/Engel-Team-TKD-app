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
      return res.status(500).json({ 
        error: 'Erro ao validar código de convite', 
        detalhes: err.message  
      });
    }
  },

  async me(req, res) {
    try {
      const usuario = await responsavelModel.buscarPorId(req.user.id);
        
      if (!usuario) {
        return res.status(404).json({ error: 'Usuário não encontrado.' });
      }
       
      return res.json(usuario);
    } catch (err) {
      console.error('Erro ao buscar perfil:', err);
      return res.status(500).json({ error: 'Erro ao buscar perfil.' });
    }
  },

  async cadastroResponsavel(req, res) {
    try {
      const { 
        codigo, 
        nome, 
        email, 
        senha 
      } = req.body;

      if (!codigo || !nome || !email || !senha) {  
        return res.status(400).json({ error: 'Preencha o código e os dados do responsável.' }); 
      }

      if (senha.length < 6) {
        return res.status(400).json({ error: 'A senha deve ter pelo menos 6 caracteres.' });
      }

      const convite = await conviteModel.buscarConviteValido(codigo);
      if (!convite) {
        return res.status(400).json({ error: 'Código de convite inválido, expirado ou já utilizado.' });
      }

      const emailEmUso = await responsavelModel.buscarPorEmail(email);
      if (emailEmUso) {
        return res.status(400).json({ error: 'Este e-mail já está em uso.' });
      }

      const senhaHash = await bcrypt.hash(senha, 10);

      const novoResponsavel = await responsavelModel.cadastrar({    
        nome: nome,      
        email: email,        
        senha: senhaHash,        
        role: 'responsavel'
      });

      const alunoAtualizado = await responsavelModel.vincularResponsavel(convite.aluno_id, novoResponsavel.id);
      
      await conviteModel.marcarComoUsado(convite.id, novoResponsavel.id);

      const token = jwt.sign(
        { id: novoResponsavel.id, role: 'responsavel' },
        process.env.JWT_SECRET,
        { expiresIn: '3d' }
      );

      return res.status(201).json({ 
        message: 'Cadastro realizado com sucesso!',        
        token,
        role: 'responsavel',
        aluno_id: alunoAtualizado.id, 
        nome_responsavel: novoResponsavel.nome
      });

    } catch (err) { 
      console.error('Erro no cadastro do responsável:', err);   
      return res.status(500).json({ error: 'Erro ao realizar cadastro', detalhes: err.message });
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

      let aluno_id = null;
      if (usuario.role === 'responsavel') {
        const aluno = await alunoModel.buscarPorResponsavel(usuario.id);
        aluno_id = aluno?.id || null;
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
        },
        aluno_id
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
