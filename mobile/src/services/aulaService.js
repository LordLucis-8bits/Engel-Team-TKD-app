import { api } from './api';

export const aulaService = {
    buscarPresenca: async (alunoId) => {
        const response = await api.get(`/aulas/aluno/${alunoId}/resumo`);
        return response.data;
    },

    listarAulas: async (page = 1, limit = 10) => {
        const response = await api.get(`/aulas?page=${page}&limit=${limit}`);
        return response.data;
    },

    buscarPorId: async (id) => {
        const response = await api.get(`/aulas/${id}`);
        return response.data;
    },

    criarAula: async (aulaData) => {
        const response = await api.post('/aulas', aulaData);
        return response.data;
    },

    atualizarAula: async (id, aulaData) => {
        const response = await api.put(`/aulas/${id}`, aulaData);
        return response.data;
    },
    
    deletarAula: async (id) => {
        const response = await api.delete(`/aulas/${id}`);
        return response.data;
    },

    registrarPresenca: async (aulaId, presencaData) => {
        const response = await api.post(`/aulas/${aulaId}/presencas`, presencaData);
        return response.data;
    }
    
}