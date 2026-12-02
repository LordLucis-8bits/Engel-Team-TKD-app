import { api } from './api';

export const alunoService = {
  buscarMeuAtleta: async (alunoId) => {
    const response = await api.get(`/alunos/${alunoId}`);
    return response.data;
  },

  atualizarAluno: async (alunoId, dadosAtualizados) => {
    const response = await api.put(`/alunos/${alunoId}`, dadosAtualizados);
    return response.data;
  },

  listarMeusFilhos: async () => {
    const response = await api.get('/alunos/meus-filhos');
    return response.data;
  },

  totalAlunos: async () => {
    const response = await api.get('/alunos/total');
    return response.data.totalAlunos;
  }
};