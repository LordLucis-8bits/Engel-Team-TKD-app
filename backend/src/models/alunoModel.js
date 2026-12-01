const db = require('../config/db');

const AlunoModel = {
    async cadastrarAlunos(dados) {
        const {
            nome,
            dataNascimento,
            idade,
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
            cpf,
        } = dados;

        const query = `
            INSERT INTO alunos (nome, dataNascimento, idade, sexo, faixa, tipoFaixa, categoria, altura, foto, cidade, estado, bolsa_atleta, responsavel_id, cpf)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, cpf)
            RETURNING *;
        `;

        const values = [
            nome,
            dataNascimento,
            idade,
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
            cpf,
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

    async buscarPorCpf(cpf) {
        const query = 'SELECT * FROM alunos WHERE cpf = $1;';
        const result = await db.query(query, [cpf]);
        return result.rows[0] || null;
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
            idade,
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
            UPDATE alunos SET nome = $1, dataNascimento = $2, idade = $3, sexo = $4, faixa = $5, tipoFaixa = $6, categoria = $7,
            altura = $8, foto = $9, cidade = $10, estado = $11, bolsa_atleta = $12 WHERE id = $13    
            RETURNING *;
        `;

        const values = [
            nome,
            dataNascimento,
            idade,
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