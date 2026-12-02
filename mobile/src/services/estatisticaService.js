import { api } from  './api';

export const estatisticaService = {
    dashboardAdmin: async () => {
        const response = await api.get('/estatisticas/geral');
        return response.data; 
    },

    desempenhoAluno: async (alunoId) => {
        const response = await api.get(`/estatisticas/aluno/${alunoId}`);
        return response.data;
    }
}