import { api } from './api';

export const authService = {
  login: async (email, senha) => {
    const response = await api.post('/auth/login', { email, senha });
    return response.data; // Retorna { token, role, id }
  },

  cadastrarResponsavel: async (dados) => {
    const response = await api.post('/auth/cadastro', dados);
    return response.data; // Retorna { token, aluno_id, role }
  }
};