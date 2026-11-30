const db = require('../config/db');

const EstatisticaModel = {
    async buscarTotalAlunos() {
        const query = 'SELECT COUNT(*) as total FROM alunos';
        const result = await db.query(query);
        return parseInt(result.rows[0].total);
    },

    async buscarMediaEquipe() {
        const query = 'SELECT AVG(media_geral) as media FROM boletins';
        const result = await db.query(query);
        return Number(result.rows[0].media || 0).toFixed(1);
    },

    async buscarTopFaltas(limit = 5) {
        const query = `
            SELECT a.nome, COUNT(p.id) as faltas
            FROM presencas p
            JOIN alunos a ON a.id = p.aluno_id
            WHERE p.presente = false
            GROUP BY a.nome
            ORDER BY faltas DESC
            LIMIT $1
        `;
        const result = await db.query(query, [limit]);
        return result.rows;
    }
};

module.exports = EstatisticaModel;