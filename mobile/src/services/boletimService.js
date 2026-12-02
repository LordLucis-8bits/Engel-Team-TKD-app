import { api } from './api';

export const boletimService = {
     cadastrarBoletim: async (boletimData) => {
        const response = await api.post('/boletins', boletimData);
        return response.data;
    },

    buscarBoletim: async (boletimId) => {
        const response = await api.get(`/boletins/${boletimId}`);
        return response.data;
    },

    listarBoletinsAluno: async (alunoId) => {
        const response = await api.get(`/boletins/aluno/${alunoId}`);
        return response.data;
    },

}