const db = require('../config/db');

const ResponsavelModel = {
  async cadastrar({ nome, email, senha, role }) {
    const result = await db.query(
      `INSERT INTO users (nome, email, senha, role)
       VALUES ($1, $2, $3, $4)
       RETURNING id, nome, email, role;`,
      [nome, email, senha, role]
    );
    return result.rows[0];
  },
  
  async buscarParaLogin(id) {
    const query = 'SELECT * FROM users WHERE id = $1'; 
    const result = await db.query(query, [id]);
    return result.rows[0];
  },

  async listarTodos() {
    const query = `
      SELECT id, nome, email, role, created_at 
      FROM users 
      WHERE role IN ('responsavel', 'professor') 
      ORDER BY nome ASC;
    `;
    
    const result = await db.query(query);
    return result.rows;
  },

  async buscarPorId(id) {
    const result = await db.query('SELECT id, nome, email, role FROM users WHERE id = $1;', [id]);
    return result.rows[0] || null
  },

  async buscarPorIdComSenha(id) {
    const result = await db.query('SELECT * FROM users WHERE id = $1;', [id]);
    return result.rows[0] || null
  },
  
  async atualizar(id, { nome, email }) {
    const result = await db.query(`
      UPDATE users SET nome = COALESCE($1, nome), email = COALESCE($2, email), senha = COALESCE($3, senha)
      WHERE id = $4 RETURNING id, nome, email, role;
    `,
    [nome, email, id]);
    return result.rows[0] || null;
  },

  async buscarPorEmail(email) {
    const result = await db.query('SELECT * FROM users WHERE email = $1;', [email]);
    return result.rows[0] || null;
  },

  async deletarResponsavel(id) {
    const query = 'DELETE FROM users WHERE id = $1 RETURNING *;';
    const result = await db.query(query, [id]);
    
    if (result.rows.length === 0) {
      throw new Error('Responsável não encontrado');
    }
    return result.rows[0];
  },

  async buscarResponsavelPorIdAluno(id) {
    const query = `
      SELECT u.id, u.nome, u.email 
      FROM users u
      JOIN alunos a ON a.responsavel_id = u.id
      WHERE a.id = $1;
    `; 

    const result = await db.query(query, [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Este aluno não possui um responsável vinculado.' });
    }
    return result.rows[0] || null;
  },
  
  async vincularResponsavel(aluno_id, responsavel_id) {    
    const query = 'UPDATE alunos SET responsavel_id = $1 WHERE id = $2 RETURNING *;';   
    const result = await db.query(query, [responsavel_id, aluno_id]);
    return result.rows[0];
  },

  async desvincularResponsavel(aluno_id) {
    const query = `
      UPDATE alunos 
      SET responsavel_id = NULL 
      WHERE id = $1 
      RETURNING *;
    `;
    const result = await db.query(query, [aluno_id]);
    
    if (result.rows.length === 0) {
      throw new Error('Aluno não encontrado');
    }
    return result.rows[0];
  },
};

module.exports = ResponsavelModel;