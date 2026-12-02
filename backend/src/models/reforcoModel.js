const db = require("../config/db");

const ReforcoModel = {
  async adicionarReforco(dados) {
    const { aluno_id, professor_id, materia, evolucao } = dados;
    const query = `
      INSERT INTO reforcos (aluno_id, professor_id, materia, evolucao)
      VALUES ($1, $2, $3, $4) RETURNING *;
    `;
    const result = await db.query(query, [aluno_id, professor_id, materia, evolucao]);
    return result.rows[0];
  },

  async listarPorAlunos(page = 1, limit = 10) {
    const offset = (page - 1) * limit;
    const result = await db.query(
    `SELECT r.*, a.nome as aluno_nome 
    FROM reforcos r 
    JOIN alunos a ON r.aluno_id = a.id 
    ORDER BY r.data_lancamento DESC
    LIMIT $1 OFFSET $2`, [limit, offset])
    return result.rows;
  },
};
module.exports = ReforcoModel;