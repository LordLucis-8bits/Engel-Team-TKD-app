import { api } from '../api';

export const competicaoService = {
    listarCompeticoes: async () => {
        const response = await api.get('/competicoes');
        return response.data;
    },

    cadastrarCompeticao: async (competicaoData) => {
        const response = await api.post('/competicoes', competicaoData);
        return response.data;
    },
}

