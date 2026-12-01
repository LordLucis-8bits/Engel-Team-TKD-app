const db = require("../config/db");

const ReforcoModel = {
  async adicionarReforco(dados) {
    const { aluno_id, professor_id, materia, evolucao } = dados;
    const query = `
      INSERT INTO reforcos (aluno_id, professor_id, materia, evolucao)
      VALUES ($1, $2, $3, $4) 
      RETURNING *;
    `;
    const result = await db.query(query, [aluno_id, professor_id, materia, evolucao]);
    return result.rows.at(0);
  },

  async listarPorAluno(aluno_id) {
    const query = `
      SELECT 
        r.*,
        u.nome AS professor_nome
      FROM reforcos r
      LEFT JOIN users u ON r.professor_id = u.id
      WHERE r.aluno_id = $1 
      ORDER BY r.data_lancamento DESC, r.id DESC;
    `;
    const result = await db.query(query, [aluno_id]);
    return result.rows;
  }
};

module.exports = ReforcoModel;
