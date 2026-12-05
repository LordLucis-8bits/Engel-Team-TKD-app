const db = require('../config/db');

const CompeticaoModel = {
  async adicionarCompeticao(dados) {
    const { aluno_id, nome_campeonato, data_competicao, colocacao, pontos } = dados;
    const query = `
      INSERT INTO competicoes (aluno_id, nome_campeonato, data_competicao, colocacao, pontos)
      VALUES ($1, $2, $3, $4, $5) RETURNING *;
    `;
    const result = await db.query(query, [aluno_id, nome_campeonato, data_competicao, colocacao, pontos]);
    return result.rows[0];
  },
  
  async listarCompeticaoPorAluno(alunoId, ano = new Date().getFullYear()) {
    const query = `
      SELECT 
      id,     
      data_competicao,
      nome_campeonato,   
      categoria,
      colocacao,
      pontos
      FROM competicoes
      WHERE aluno_id = $1
      AND EXTRACT(YEAR FROM data_competicao) = $2
      ORDER BY data_competicao DESC
    `;
    
    const { rows } = await db.query(query, [alunoId, ano]);
    return rows;
  },

  async listarRanking(ano = new Date().getFullYear()) {
    const query = `
        SELECT 
        a.id AS aluno_id,
        a.nome AS aluno_nome,
        a.faixa,
        a.foto,
        COUNT(c.id) AS total_campeonatos,
        COALESCE(SUM(c.pontos), 0) AS total_pontos
        FROM alunos a
        LEFT JOIN competicoes c 
        ON a.id = c.aluno_id 
        AND EXTRACT(YEAR FROM c.data_competicao) = $1
        GROUP BY a.id, a.nome, a.faixa, a.foto
        ORDER BY total_pontos DESC, a.nome ASC
      `;

    const { rows } = await db.query(query, [ano]);
    return rows.map(row => ({
      ...row,
      total_campeonatos: parseInt(row.total_campeonatos, 10),
      total_pontos: parseInt(row.total_pontos, 10)
    }));
  }
};

module.exports = CompeticaoModel;