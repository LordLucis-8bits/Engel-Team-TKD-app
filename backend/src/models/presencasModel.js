const db = require('../config/db');

const presencasModel = {
    async registrarPresenca(aula_Id, aluno_Id, presente) {
        const query = `
            INSERT INTO presencas (aula_Id, aluno_Id, presente)
            VALUES ($1, $2, $3)
            ON CONFLICT (aula_Id, aluno_Id) DO UPDATE SET presente = $3
            RETURNING *;
        `;

        const result = await db.query(query, [aula_Id, aluno_Id, presente]);
        return result.rows[0];
    },

    async BuscarPresencaPorAula(aula_id) {
        const query = `
            SELECT p.*, a.nome, a.faixa, a.tipoFaixa, a.foto
            FROM presencas p
            JOIN alunos a ON p.aluno_id = a.id
            WHERE p.aula_id = $1
            ORDER BY a.nome;
        `;

        const result = await db.query(query, [aula_id]);
        return result.rows;
    },

    async BuscarPresencaPorAluno(aluno_id) {
        const query = `
            SELECT p.*, au.titulo, au.data, au.horario_inicio, au.tipo_faixa
            FROM presencas p
            JOIN aulas au ON p.aula_id = au.id
            WHERE p.aluno_id = $1
            ORDER BY au.data DESC;
        `;

        const result = await db.query(query, [aluno_id]);
        return result.rows;
    },

    async TotalPresencasDeAluno(aluno_id) {
        const query = `
            SELECT COUNT(*) AS total
            FROM presencas
            WHERE aluno_id = $1 AND presente = true;
        `;

        const result = await db.query(query, [aluno_id]);
        return parseInt(result.rows[0].total);
    },
    
    async ResumoPresencaAluno(aluno_id, mes = new Date().getMonth() + 1, ano = new Date().getFullYear()) {
        const query = `
            SELECT                              
            COUNT(p.id) AS aulas_registradas,                                
            SUM(CASE WHEN p.presente = true THEN 1 ELSE 0 END) AS presencas,                                
            SUM(CASE WHEN p.presente = false THEN 1 ELSE 0 END) AS faltas                                        
            FROM presencas p                
            JOIN aulas a ON a.id = p.aula_id                
            WHERE p.aluno_id = $1                
            AND EXTRACT(MONTH FROM a.data) = $2                
            AND EXTRACT(YEAR FROM a.data) = $3
        `;

        const result = await db.query(query, [aluno_id, mes, ano]);
        const dados = result.rows.at(0);
            
        const AULAS_NO_MES = 10;
        const faltas = parseInt(dados.faltas || 0, 10);
        const presencas = parseInt(dados.presencas || 0, 10);

        //Regra: 10 aulas no mês. Cada falta desconta 10% (1 falta = 90%, 4 faltas = 60%, etc.)
        // Math.max(0, ...) evita porcentagem negativa caso o aluno falte mais de 10 vezes
        const porcentagem = Math.max(0, ((AULAS_NO_MES - faltas) / AULAS_NO_MES) * 100);

        return {         
            mes,           
            ano,         
            meta_aulas_mes: AULAS_NO_MES,        
            aulas_registradas: parseInt(dados.aulas_registradas || 0, 10),
            presencas,
            faltas,
            porcentagem: Math.round(porcentagem),
            alerta_baixa_frequencia: faltas >= 4     
        };
    }
};

module.exports = presencasModel;