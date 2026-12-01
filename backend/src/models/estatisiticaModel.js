const db = require('../config/db');

const EstatisticaModel = {
    async buscarTotalAlunos() {
        const query = 'SELECT COUNT(*) as total FROM alunos';
        const result = await db.query(query);
        return parseInt(result.rows.at(0).total, 10);
    },

    //Calcula a média geral de todos os alunos no ano especificado
    //ex: ano = 2023, retorna a média geral de todos os alunos no ano de 2023
    async buscarMediaEquipe(ano = new Date().getFullYear()) {
        const query = `
            SELECT AVG(media_aluno) as media
            FROM (
                SELECT AVG(media_geral) as media_aluno
                FROM boletins
                WHERE EXTRACT(YEAR FROM created_at) = $1
                GROUP BY aluno_id
            ) sub
        `;
        const result = await db.query(query, [ano]);
        return Number(result.rows.at(0).media || 0).toFixed(1);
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
        return result.rows.map(row => ({
            nome: row.nome,
            faltas: parseInt(row.faltas, 10)
        }));
    },

    //Calcula a média anual de cada aluno, considerando se enviou 1 boletim (parcial) ou 2 boletins (ano fechado)
    async buscarMediaAnualPorAluno(ano = new Date().getFullYear()) {
        const query = `
            SELECT 
                a.id AS aluno_id,
                a.nome AS aluno_nome,
                a.faixa,
                COUNT(b.id) AS boletins_enviados, -- Mostra se enviou 1 (parcial) ou 2 (ano fechado)
                COALESCE(AVG(b.media_geral), 0) AS media_final_ano,
                COALESCE(SUM(b.faltas_escolares), 0) AS total_faltas_ano      
            FROM alunos a 
            LEFT JOIN boletins b       
                ON a.id = b.aluno_id 
                AND EXTRACT(YEAR FROM b.created_at) = $1
            GROUP BY a.id, a.nome, a.faixa
            ORDER BY media_final_ano DESC, a.nome ASC
        `;

        const { rows } = await db.query(query, [ano]);
        
        return rows.map(row => ({
            aluno_id: row.aluno_id,
            aluno_nome: row.aluno_nome,
            faixa: row.faixa,
            boletins_enviados: parseInt(row.boletins_enviados, 10),
            status_ano: parseInt(row.boletins_enviados, 10) >= 2 ? 'Fechado' : 'Parcial',
            media_final_ano: Number(Number(row.media_final_ano).toFixed(1)),
            total_faltas_ano: parseInt(row.total_faltas_ano, 10)
        }));
    },

    //Gráfico comparando Meio do Ano vs Final do Ano 
    async buscarDadosGraficoAluno(alunoId, ano = new Date().getFullYear()) {
        const query = `
            SELECT 
                periodo,
                media_geral,
                faltas_escolares
            FROM boletins
            WHERE aluno_id = $1 
              AND EXTRACT(YEAR FROM created_at) = $2
            ORDER BY created_at ASC
            LIMIT 2
        `;
        const { rows } = await db.query(query, [alunoId, ano]);

        if (rows.length === 0) {
            return {
                temDados: false,
                labels: ['Sem boletim'],
                notas: Array(1).fill(0),
                faltas: Array(1).fill(0),
                mediaAnual: 0
            };
        }

        const notas = rows.map(r => Number(r.media_geral || 0));
        const somaNotas = notas.reduce((acc, nota) => acc + nota, 0);
        const mediaAnual = Number((somaNotas / notas.length).toFixed(1));

        // Cálculo da tendência (Meio do ano vs Final do ano)
        let tendencia = 'aguardando_final'; //Só tem um boletim lancado, então não dá pra comparar ainda
        let diferenca = 0;

        if (notas.length >= 2) {
            diferenca = Number((notas.at(1) - notas.at(0)).toFixed(1));
            if (diferenca > 0) tendencia = 'melhorou';
            else if (diferenca < 0) tendencia = 'piorou';
            else tendencia = 'manteve';
        }

        return {
            temDados: true,
            labels: rows.map(r => r.periodo),
            notas,
            faltas: rows.map(r => parseInt(r.faltas_escolares || 0, 10)),
            mediaAnual,
            tendencia, // 'melhorou' | 'piorou' | 'manteve' | 'aguardando_final'
            diferenca  //Ex: +1.5 ou -0.8
        };
    }
};

module.exports = EstatisticaModel;
