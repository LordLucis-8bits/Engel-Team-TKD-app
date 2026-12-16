import { api } from './api';

export const aulaService = {
    resumoAula: async (alunoId) => {
        const response = await api.get(`/aulas/aluno/${alunoId}/resumo`);
        return response.data.resumo;
    },

    criarAula: async (aulaData) => {
        const response = await api.post('/aulas', aulaData);
        return response.data;
    },

    listarAulas: async (page = 1, limit = 100) => {
        const response = await api.get(`/aulas?page=${page}&limit=${limit}`);
        return response.data.aulas;
    },

    buscarPorId: async (id) => {
        const response = await api.get(`/aulas/${id}`);
        return response.data.aula;
    },

    listarAlunosDaAula: async (id) => {
        const response = await api.get(`/aulas/${id}/alunos`);
        return response.data.alunos;
    },

    buscarPresencasDaAula: async (id) => {
        const response = await api.get(`aulas/${id}/buscar-presencas`);
        return response.data.presencas;
    },

    atualizarAula: async (id, aulaData) => {
        const response = await api.put(`/aulas/${id}`, aulaData);
        return response.data.aula;
    },
    
    deletarAula: async (id) => {
        const response = await api.delete(`/aulas/${id}`);
        return response.data;
    },

    registrarPresenca: async (aulaId, presencaData) => {
        const response = await api.post(`/aulas/${aulaId}/presencas`, presencaData);
        return response.data.presenca;
    }
    
}