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

    buscarAlunosPorAulas: async (tipo_faixa) => {
        const response = await api.get(`/aulas/alunos?tipo_faixa=${tipo_faixa}`);
        return response.data;
    },
    
}