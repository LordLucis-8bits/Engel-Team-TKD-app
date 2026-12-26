import { api } from './api';

export const competicaoService = {
    listarRanking: async (ano = new Date().getFullYear()) => {
        const response = await api.get(`/competicoes/ranking?ano=${ano}`);
        return response.data.ranking;
    },

    listarCompeticoes: async () => {
        const response = await api.get('/competicoes/listarCompeticoes');
        return response.data.competicao;
    },

    buscarPorId: async (id) => {
        const response = await api.get(`/competicoes/${id}`);
        return response.data;
    },

    deletarCompeticao: async (id) => {
        const response = await api.delete(`/competicoes/${id}`);
        return response.data;
    },

    cadastrarCompeticao: async (competicaoData) => {
        const response = await api.post('/competicoes', competicaoData);
        return response.data;
    },

    buscarCompeticoesPorAluno: async (id, ano) => {
        const response = await api.get(`/competicoes/aluno/${id}?ano=${ano}`);
        return response.data;
    },
}

