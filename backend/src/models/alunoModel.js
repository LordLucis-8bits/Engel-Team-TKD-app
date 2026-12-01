const db = require('../config/db');

const AlunoModel = {
    async cadastrarAlunos(dados) {
        const {
            nome,
            dataNascimento,
            sexo,
            faixa,
            tipoFaixa,
            categoria,
            altura,
            foto,
            cidade,
            estado,
            bolsa_atleta,
            responsavel_id,
        } = dados;

        const query = `
            INSERT INTO alunos (nome, dataNascimento, sexo, faixa, tipoFaixa, categoria, altura, foto, cidade, estado, bolsa_atleta, responsavel_id)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
            RETURNING *;
        `;

        const values = [
            nome,
            dataNascimento || null,  
            sexo || null,  
            faixa || null,  
            tipoFaixa || null,   
            categoria || null,   
            altura || null,
            foto || 'default-photo-user.png',   
            cidade || null,    
            estado || null,   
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
        const result = await db.query('SELECT * FROM alunos LIMIT $1 OFFSET $2;', [limit, offset])
        return result.rows;
    },

    async buscarPorResponsavel(responsavelId) {
        const query = 'SELECT * FROM alunos WHERE responsavel_id = $1;';
        const result = await db.query(query, [responsavelId]);
        return result.rows;
    },
  
    async vincularResponsavel(aluno_id, responsavel_id) {    
        const query = 'UPDATE alunos SET responsavel_id = $1 WHERE id = $2 RETURNING *;';   
        const result = await db.query(query, [responsavel_id, aluno_id]);
        return result.rows[0];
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
    
    async atualizarAluno(id, dadosAtualizados) {
        const {
            nome,
            dataNascimento,
            sexo,
            faixa,
            tipoFaixa,
            categoria,
            altura,
            foto,
            cidade,
            estado,
            bolsa_atleta,
        } = dadosAtualizados;

        const query = `
            UPDATE alunos SET nome = $1, dataNascimento = $2,sexo = $3, faixa = $4, tipoFaixa = $5, categoria = $6,
            altura = $7, foto = $8, cidade = $9, estado = $10, bolsa_atleta = $11
            WHERE id = $12 
            RETURNING *;
        `;

        const values = [
            nome,
            dataNascimento,
            sexo,
            faixa,
            tipoFaixa,
            categoria,
            altura,
            foto,
            cidade,
            estado,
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