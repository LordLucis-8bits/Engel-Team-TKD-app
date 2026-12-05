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
  
  async buscarPorId(id) {
    const result = await db.query('SELECT id, nome, email, role FROM users WHERE id = $1;', [id]);
    return result.rows[0] || null
  },
  
  async atualizar(id, { nome, email }) {
    const result = await db.query(`
      UPDATE users SET nome = COALESCE($1, nome), email = COALESCE($2, email)
      WHERE id = $3 RETURNING id, nome, email, role;
    `,
    [nome, email, id]
  );
  return result.rows[0] || null;
},

  async buscarPorEmail(email) {
    const result = await db.query('SELECT * FROM users WHERE email = $1;', [email]);
    return result.rows[0] || null;
  },
};

module.exports = ResponsavelModel;