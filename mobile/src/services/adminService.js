import { api } from '../api';

export const adminService = {
    gerarConvite: async () => {
        const response = await api.post('/admin/gerar-convite');
        return response.data;
    },

    listarConvites: async () => {
        const response = await api.get('/admin/listar-convites');
        return response.data;
    },

    listarAlunos: async () => {
        const response = await api.get('/admin/alunos');
        return response.data;
    },

    criarAluno: async (alunoData) => {
        const response = await api.post('/admin/alunos', alunoData);
        return response.data;
    },

    atualizarAluno: async (id, alunoData) => {
        const response = await api.put(`/admin/alunos/${id}`, alunoData);
        return response.data;
    },
    
    deletarAluno: async (id) => {
        const response = await api.delete(`/admin/alunos/${id}`);
        return response.data;
    },

    buscarAlunoPorId: async (id) => {
        const response = await api.get(`/admin/alunos/${id}`);
        return response.data;
    }
}
