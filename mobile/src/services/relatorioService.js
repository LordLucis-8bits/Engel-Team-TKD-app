import { api } from './api';

export const relatorioService = {

    GerarRelatorioAlunoPDF: async (alunoId) => {
        const response = await api.get(`/relatorios/aluno/${alunoId}`);
        return response.data
    },

    GerarRelatorioEquipePDF: async () => {
        const response = await api.get('/relatorios/equipe');
        return response.data
    }
}
