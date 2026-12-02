import { api } from '../api';

export const competicaoService = {
    listarRanking: async (ano) => {
        const response = await api.get(`/competicoes/ranking?ano=${ano}`);
        return response.data;
    },

    cadastrarCompeticao: async (competicaoData) => {
        const response = await api.post('/competicoes', competicaoData);
        return response.data;
    },

    buscarCompeticoesPorAluno: async (alunoId, ano) => {
        const response = await api.get(`/competicoes/${alunoId}?ano=${ano}`);
        return response.data;
    },
}

