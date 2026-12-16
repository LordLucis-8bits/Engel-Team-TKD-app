import { api } from './api';

export const responsavelService = {
    atualizarMeuAtleta: async (alunoId, dados) => {
        const response = await api.put(`/alunos/${alunoId}`, dados);
        return response.data;
    },

    listarMeusFilhos: async () => {
        const response = await api.get('/responsaveis/meus-filhos');
        return response.data;
    },
    
    alterarSenha: async (dados) => {
        const response = await api.put('/responsaveis/alterar-senha', dados);
        return response.data;
    },

    buscarMeuAtletaId: async (alunoId) => {
        const response = await api.get(`/alunos/${alunoId}`);
        return response.data;
    },

    buscarResponsavelDoAluno: async (alunoId) => {
        const response = await api.get(`/admin/alunos/${alunoId}/responsavel`);
        return response.data;
    },

    listarTodos: async () => {
        const response = await api.get('/responsaveis');
        return response.data;
    },

    buscarPorId: async (id) => {
        const response = await api.get(`/responsaveis/${id}`);
        return response.data;
    },

    atualizarResponsavel: async (responsavelId, dados) => {
        const response = await api.put(`/responsaveis/${responsavelId}`, dados);
        return response.data;
    },

    deletarConta: async (responsavelId) => {
        const response = await api.delete(`/responsaveis/${responsavelId}`);
        return response.data;
    }
}