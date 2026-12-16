import { api } from '../api';

export const adminService = {
    gerarConvite: async (id) => {
        const response = await api.post('/admin/gerar-convite', { aluno_id: id });
        return response.data;
    },

    listarConvites: async () => {
        const response = await api.get('/admin/listar-convites');
        return response.data;
    },

    dashboardAdmin: async (ano) => {
        const response = await api.get(`/estatisticas/dashboard?ano=${ano}`);
        return response.data;
    },

    carregarPerfil: async () => {
        const response = await api.get('/auth/me');
        return response.data;
    }
}
