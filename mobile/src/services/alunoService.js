import { api } from './api';

export const alunoService = {
  cadastrarAluno: async (dados) => {
    const response = await api.post('/alunos', dados);
    return response.data.aluno;
  },

  atualizarAluno: async (alunoId, dadosAtualizados) => {
    const response = await api.put(`/alunos/${alunoId}`, dadosAtualizados);
    return response.data;
  },

  buscarAlunoPorId: async (id) => {
    const response = await api.get(`/alunos/${id}`);
    return response.data;
  },

  deletarAluno: async (id) => {
    const response = await api.delete(`/alunos/${id}`);
    return response.data;
  },

  listarAlunos: async () => {
    const response = await api.get('/alunos');
    return response.data;
  },
};