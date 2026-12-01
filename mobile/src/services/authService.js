import { api } from './api';

export const authService = {
  //Login e retorna o token, role e id
  async login(email, senha) {
    const response = await api.post('/auth/login', { email, senha });
    return response.data;
  },

  //Faz o auto-cadastro do pai via CPF do aluno
  async cadastrarResponsavel({ cpf, nome_pai, email_pai, senha_pai }) {
    const response = await api.post('/auth/cadastro', {
      cpf,
      nome_pai,
      email_pai,
      senha_pai
    });
    return response.data;
  }
};