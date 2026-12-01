const responsavelModel = require('../models/responsavelModel');
const alunoModel = require('../models/alunoModel');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const authController = {
     async cadastroResponsavel(req, res) {
      try {
        const { cpf, nome_pai, email_pai, senha_pai } = req.body;

        if (!cpf || !nome_pai || !email_pai || !senha_pai) {  
          return res.status(400).json({ error: 'Todos os campos são obrigatórios' }); 
        }
   
        const aluno = await alunoModel.buscarPorCpf(cpf);   
        if (!aluno) {        
          return res.status(404).json({ error: 'CPF não encontrado. Verifique com a equipe.' });    
        }

        if (aluno.responsavel_id) {
          return res.status(400).json({ error: 'Este aluno já possui um responsável cadastrado.' });
        }

        const emailEmUso = await responsavelModel.buscarPorEmail(email_pai);

        if (emailEmUso) {
          return res.status(400).json({ error: 'Este e-mail já está em uso.' });
        }

        const senhaHash = await bcrypt.hash(senha_pai, 10);

      
        const novoResponsavel = await responsavelModel.cadastrar({    
          nome: nome_pai,      
          email: email_pai,        
          senha: senhaHash,        
          role: 'responsavel'
        });
      
        await alunoModel.vincularResponsavel(aluno.id, novoResponsavel.id);

        const token = jwt.sign(
          { id: novoResponsavel.id, role: 'responsavel' },
          process.env.JWT_SECRET,
          { expiresIn: '7d' }
        );
 
        return res.status(201).json({ 
          message: 'Cadastro realizado com sucesso!',        
          token,
          role: 'responsavel',
          aluno_id: aluno.id, 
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
        return res.status(401).json({ error: 'Senha inválido' });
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
  },
}

module.exports = authController;