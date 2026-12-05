import { api } from './api';

export const relatorioService = {
    handleGerarPDF: async (alunoId) => {
        const response = await api.get(`/relatorios/aluno/${alunoId}`);
        return response.data
    }
}
