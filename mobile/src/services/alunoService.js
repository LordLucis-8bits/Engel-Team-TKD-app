import { api } from './api';

export const alunoService = {
  buscarMeuAtleta: async (alunoId) => {
    const response = await api.get(`/alunos/${alunoId}`);
    return response.data;
  },

  buscarPresenca: async (alunoId) => {
    const response = await api.get(`/aulas/aluno/${alunoId}/resumo`);
    return response.data;
  },

  buscarBoletins: async (alunoId) => {
    const response = await api.get(`/boletins/aluno/${alunoId}`);
    return response.data;
  },

  buscarReforcos: async (alunoId) => {
    const response = await api.get(`/reforcos/aluno/${alunoId}`);
    return response.data;
  }
};