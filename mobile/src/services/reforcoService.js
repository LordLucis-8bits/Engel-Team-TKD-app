import { api } from './api';

export const reforcoService = {
    cadastrarReforco: async (reforcoData) => {
        const response = await api.post('/reforcos', reforcoData);
        return response.data;
    },

    listarReforcos: async (page = 1, limit = 10) => {
        const response = await api.get(`/reforcos?page=${page}&limit=${limit}`);
        return response.data;
    }
}