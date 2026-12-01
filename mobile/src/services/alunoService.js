import { api } from './api';

export const alunoService = {
  buscarMeuAtleta: async (alunoId) => {
    const response = await api.get(`/alunos/${alunoId}`);
    return response.data;
  },

  buscarReforcos: async (alunoId) => {
    const response = await api.get(`/reforcos/aluno/${alunoId}`);
    return response.data;
  }
};