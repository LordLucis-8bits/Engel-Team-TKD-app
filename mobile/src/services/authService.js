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

  async cadastrarUsuario(usuarioData) {
    const response = await api.post('/auth/cadastro', usuarioData);
    return response.data;
  },
};