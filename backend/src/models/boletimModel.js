const db = require('../config/db');

const BoletimModel = {
   async acrescentarBoletins(dados) {
    const { aluno_id, foto_boletim, notas } = dados;
    
    const boletinsCriados = [];

    for (const nota of notas) {
      const query = `
      INSERT INTO boletins (aluno_id, periodo, media_geral, faltas_escolares, ano_escolar, escola, foto_boletim)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
      `;
      
      const result = await db.query(query, [
        aluno_id, 
        nota.periodo || null,     
        nota.media_geral || null,  
        nota.faltas_escolares || 0,
        nota.ano_escolar || null,
        nota.escola || null,  
        foto_boletim || null  
      ]);
      
      boletinsCriados.push(result.rows[0]);
    }
    return boletinsCriados;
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