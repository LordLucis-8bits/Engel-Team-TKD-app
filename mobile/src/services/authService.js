import { api } from './api';

export const authService = {
  async login(email, senha) {
    const response = await api.post('/auth/login', { email, senha });
    return response.data;
  },
  
  async validarConvite(codigo) {
    const response = await api.get(`/auth/validar-convite/${codigo.trim().toUpperCase()}`);
    return response.data;
  },

  cadastrarResponsavel: async (dados) => {
    const response = await api.post('/auth/cadastro', dados);
  return response.data;
}
};