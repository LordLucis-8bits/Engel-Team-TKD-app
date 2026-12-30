const db = require('../config/db');

const formatarMedia = (valor) => Number(Number(valor || 0).toFixed(1));

const EstatisticaModel = {
    async buscarTotalAlunos() {
        const query = 'SELECT COUNT(*) as total FROM alunos';
        const result = await db.query(query);
        return parseInt(result.rows.at(0).total, 10);
    },

    async buscarEvolucaoSemestralEquipe(ano = new Date().getFullYear()) {
        const query = `
            SELECT 
            periodo, 
            AVG(media_geral) AS media
            FROM boletins
            WHERE EXTRACT(YEAR FROM created_at) = $1
            GROUP BY periodo
            ORDER BY periodo ASC;
        `;
        
        const { rows } = await db.query(query, [Number(ano)]);
        
        return {
            labels: rows.map(r => r.periodo),
            valores: rows.map(r => formatarMedia(r.media)) 
        };
    },
    
    async buscarPresencaMediaEquipe() {
        const query = `
            SELECT 
            ROUND(
            (CAST(SUM(CASE WHEN presente = true THEN 1 ELSE 0 END) AS numeric)
            / NULLIF(COUNT(*), 0)) * 100
            ) AS presenca_media
            FROM presencas;
        `;
        const result = await db.query(query);
        return parseInt(result.rows[0].presenca_media, 10) || 0;
    },

    async buscarMediaAnualPorAluno(ano = new Date().getFullYear()) {
        const query = `
            SELECT 
            a.id AS aluno_id,
            a.nome AS aluno_nome,
            a.faixa,
            COUNT(b.id) AS boletins_enviados,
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
            media_final_ano: formatarMedia(row.media_final_ano), 
            total_faltas_ano: parseInt(row.total_faltas_ano, 10)
        }));
    },
    
    async buscarMediaNotasEquipe(ano = new Date().getFullYear()) {
        const query = `
            SELECT AVG(media_geral) AS media
            FROM boletins
            WHERE EXTRACT(YEAR FROM created_at) = $1;
        `;
        
        const result = await db.query(query, [Number(ano)]);
        return formatarMedia(result.rows[0]?.media);
    },
 
    async buscarDadosGraficoAluno(alunoId, ano = new Date().getFullYear()) {
        const query = `
            SELECT periodo, media_geral, faltas_escolares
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
                notas: [0],            
                faltas: [0],          
                mediaAnual: 0,           
                tendencia: 'sem_dados',           
                diferenca: 0
            };

        }
        
        const notas = rows.map(r => Number(r.media_geral || 0));
        const somaNotas = notas.reduce((acc, nota) => acc + nota, 0);
        const mediaAnual = formatarMedia(somaNotas / notas.length); 
    
        let tendencia = 'aguardando_final'; 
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
            tendencia, 
            diferenca
        };
    }
};

module.exports = EstatisticaModel;