import { api } from  './api';

export const estatisticaService = {
    dashboardAdmin: async (ano) => {
        const response = await api.get(`/estatisticas/dashboard?ano=${ano}`);
        return response.data; 
    },

    desempenhoAluno: async (alunoId, ano = new Date().getFullYear()) => {
        const response = await api.get(`/estatisticas/aluno/${alunoId}?ano=${ano}`);
        return response.data;
    },

    buscarListaAlunos: async (ano) => {
        const response = await api.get(`/estatisticas/dashboard?ano=${ano}`);
        return response.data.rendimentoAnual; 
    },
}