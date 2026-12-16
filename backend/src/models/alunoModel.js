const db = require('../config/db');

const AlunoModel = {
    async cadastrarAlunos(dados) {
        const {
            nome,
            dataNascimento,
            sexo,
            faixa,
            tipoFaixa,
            altura,
            foto,
            bolsa_atleta,
            responsavel_id,
        } = dados;

        const query = `
            INSERT INTO alunos (nome, dataNascimento, sexo, faixa, tipoFaixa, altura, foto, bolsa_atleta, responsavel_id)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
            RETURNING *;
        `;

        const values = [
            nome,
            dataNascimento || null,  
            sexo || null,  
            faixa || null,  
            tipoFaixa || null,    
            altura || null,
            foto || 'default-photo-user.png',
            bolsa_atleta ?? false, 
            responsavel_id || null,
        ];

        const result = await db.query(query, values);
        if (result.rows.length === 0) { 
            throw new Error('Erro ao cadastrar aluno');
        }
        return result.rows[0];
    },

    async listarAlunos(page = 1, limit = 10) {
        const offset = (page - 1) * limit;

        const query = `
            SELECT 
            id,
            nome,
            dataNascimento,
            faixa,
            foto,
            bolsa_atleta,
            escola,
            ano_escolar,
            EXTRACT(YEAR FROM AGE(dataNascimento::date)) AS idade
            FROM alunos 
            ORDER BY nome ASC
            LIMIT $1 OFFSET $2;
        `;
    
        const result = await db.query(query, [limit, offset]);
        return result.rows;
    },
    
    async buscarAlunoPorId(id, responsavel_id = null) {
        let query = 'SELECT * FROM alunos WHERE id = $1';
        const values = [id];
        
        if (responsavel_id) {
            query += ' AND responsavel_id = $2';
            values.push(responsavel_id);
        }
        const result = await db.query(query, values);
        return result.rows[0] || null; 
    },
    
    async buscarPorResponsavel(responsavelId) {
        const query = 'SELECT * FROM alunos WHERE responsavel_id = $1;';
        const result = await db.query(query, [responsavelId]);
        return result.rows;
    },
    
    async atualizarAluno(id, dadosAtualizados) {
        const {
            nome,
            dataNascimento,
            sexo,
            faixa,
            tipoFaixa,
            altura,
            foto,
            bolsa_atleta,
        } = dadosAtualizados;

        const query = `
            UPDATE alunos SET nome = $1, dataNascimento = $2,sexo = $3, faixa = $4, tipoFaixa = $5, altura = $6, 
            foto = $7, bolsa_atleta = $8
            WHERE id = $9
            RETURNING *;
        `;

        const values = [
            nome,
            dataNascimento,
            sexo,
            faixa,
            tipoFaixa,
            altura,
            foto,
            bolsa_atleta,
            id,
        ];

        const result = await db.query(query, values);
        if (result.rows.length === 0) {
            throw new Error('Aluno não encontrado');
        }
        return result.rows[0];
    },

    async excluirAluno(id) {
        const query = 'DELETE FROM alunos WHERE id = $1 RETURNING *;';
        const values = [id];
        const result = await db.query(query, values);
        if (result.rows.length === 0) {
            throw new Error('Aluno não encontrado');
        }
        return result.rows[0];
    }
};

module.exports = AlunoModel;