const db = require('../config/db');

const BoletimModel = {
   async cadastrarBoletim(dados) {
    const { aluno_id, periodo, media_geral, faltas_escolares, ano_escolar, escola, foto_boletim } = dados;

    const query = ` 
      INSERT INTO boletins (aluno_id, periodo, media_geral, faltas_escolares, ano_escolar, escola, foto_boletim)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *;
    `;

    const result = await db.query(query, [aluno_id, periodo, media_geral, faltas_escolares, ano_escolar, escola, foto_boletim]);
    return result.rows[0];
  },

  async verificarBoletimExistente(aluno_id, periodo) {
    const query = 'SELECT id FROM boletins WHERE aluno_id = $1 AND periodo = $2;';
    const result = await db.query(query, [aluno_id, periodo]);
    return result.rows.length > 0;
  },

  async buscarPorId(id) {
    const query = 'SELECT * FROM boletins WHERE id = $1;';
    const result = await db.query(query, [id]);
    return result.rows[0] || null;
  },

  async listarPorAluno(aluno_id) {
    const query = 'SELECT * FROM boletins WHERE aluno_id = $1 ORDER BY created_at DESC;';
    const result = await db.query(query, [aluno_id]);
    return result.rows;
  }
};

module.exports = BoletimModel;