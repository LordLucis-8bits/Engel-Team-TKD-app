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

  async resumoCompeticoesEquipe(ano = new Date().getFullYear()) {
    const query = `
      SELECT 
      nome_campeonato,
      COUNT(*) AS total_participantes,
      SUM(CASE WHEN colocacao = 1 THEN 1 ELSE 0 END) AS ouros,
      SUM(CASE WHEN colocacao = 2 THEN 1 ELSE 0 END) AS pratas,
      SUM(CASE WHEN colocacao = 3 THEN 1 ELSE 0 END) AS bronzes,
      SUM(pontos) AS total_pontos_equipe
      FROM competicoes
      WHERE EXTRACT(YEAR FROM data_competicao) = $1
      GROUP BY nome_campeonato
      ORDER BY total_pontos_equipe DESC;
    `;
    const result = await db.query(query, [Number(ano)]);
    return result.rows;
  },

  async buscarPorId(id) {
    const query = 'SELECT * FROM competicoes WHERE id = $1;';
    const values = [id];
    const result = await db.query(query, values);
    
    if (result.rows.length === 0) {
      throw new Error('Competição não encontrada');
    }
    return result.rows[0];
  },

  async listarCompeticoes() {
    const query = `
        SELECT 
        c.id,
        c.nome_campeonato,
        c.data_competicao,
        c.categoria,
        c.colocacao,
        c.pontos,
        a.nome AS aluno_nome,
        a.id AS aluno_id
        FROM competicoes c
        JOIN alunos a ON a.id = c.aluno_id
        ORDER BY c.data_competicao DESC;
      `;

    const result = await db.query(query);
    return result.rows;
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
      
    const { rows } = await db.query(query, [Number(ano)]);
    return rows.map(row => ({...row, total_campeonatos: parseInt(row.total_campeonatos, 10),
      total_pontos: parseInt(row.total_pontos, 10)
    }));
  },
    
  async excluirCompeticao(id) {
    const query = 'DELETE FROM competicoes WHERE id = $1 RETURNING *;';
    const values = [id];
    const result = await db.query(query, values);
      
    if (result.rows.length === 0) {
      throw new Error('Competição não encontrado');
    }
    
    return result.rows[0];
  }
};

module.exports = CompeticaoModel;