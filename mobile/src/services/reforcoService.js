import { api } from './api';

export const reforcoService = {
    cadastrarReforco: async (reforcoData) => {
        const response = await api.post('/reforcos', reforcoData);
        return response.data;
    },

    listarReforcos: async (id) => {
        const response = await api.get(`/reforcos/aluno/${id}`);
        return response.data;
    },

    deletarReforcos: async (id) => {
        const response = await api.delete(`/reforcos/${id}`);
        return response.data;
    }
}