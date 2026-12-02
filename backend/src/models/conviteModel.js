const db = require('../config/db');

const conviteModel = {
  async criarConvite(codigo, criadoPor, expiraEm) {
    const query = `
      INSERT INTO convites (codigo, criado_por, expira_em)
      VALUES ($1, $2, $3)
      RETURNING id, codigo, expira_em, created_at
    `;
    const { rows } = await db.query(query, [codigo, criadoPor, expiraEm]);
    return rows;
  },

  async listarConvites() {
    const query = `
      SELECT 
        c.id, 
        c.codigo, 
        c.usado, 
        c.expira_em, 
        c.created_at,
        u.nome AS usado_por_nome
      FROM convites c
      LEFT JOIN users u ON c.usado_por = u.id
      ORDER BY c.created_at DESC
    `;
    const { rows } = await db.query(query);
    return rows;
  },

  async buscarConviteValido(codigo) {
    const query = `
      SELECT * FROM convites 
      WHERE codigo = $1 AND usado = FALSE AND expira_em > NOW()
    `;
    const { rows } = await db.query(query, [codigo.toUpperCase().trim()]);
    return rows[0];
  },

  async marcarComoUsado(conviteId, usuarioId) {
    const query = `
      UPDATE convites 
      SET usado = TRUE, usado_por = $1 
      WHERE id = $2
    `;
    await db.query(query, [usuarioId, conviteId]);
  }
};

module.exports = conviteModel;