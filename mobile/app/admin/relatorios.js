import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  ActivityIndicator, 
  Alert 
} from 'react-native';
import { api } from '../../src/services/api';
import { gerarECompartilharRelatorio } from '../../src/utils/gerarRelatorioPDF';
import { MOCK_DOSSIE_ALUNO } from '../../src/utils/mockData';

export default function RelatoriosAdmin() {
  const [alunos, setAlunos] = useState([]);
  const [loadingLista, setLoadingLista] = useState(true);
  const [gerandoId, setGerandoId] = useState(null);

  const hoje = new Date();
  const anoAtual = hoje.getFullYear();
  const mesAtual = hoje.getMonth(); // 10 = Novembro, 11 = Dezembro
  const estaNoPeriodoFinal = mesAtual >= 10;

  // Contagem regressiva para 1º de Novembro
  const dataLiberacao = new Date(anoAtual, 10, 1);
  const diasFaltando = Math.ceil((dataLiberacao.getTime() - hoje.getTime()) / (1000 * 60 * 60 * 24));

  useEffect(() => {
    async function carregarLista() {
      try {
        const response = await api.get(`/estatisticas/geral?ano=${anoAtual}`);
        setAlunos(response.data.rendimentoAnual || []);
      } catch (error) {
        console.error('Erro ao carregar alunos para relatório:', error);
        // Mock caso o banco ainda esteja vazio
        setAlunos([
          { aluno_id: 1, aluno_nome: 'Gabriel Silva (Exemplo)', faixa: 'Azul', boletins_enviados: 2, status_ano: 'Fechado', media_final_ano: 8.2 },
          { aluno_id: 2, aluno_nome: 'Ana Clara (Exemplo)', faixa: 'Amarela', boletins_enviados: 1, status_ano: 'Parcial', media_final_ano: 7.5 }
        ]);
      } finally {
        setLoadingLista(false);
      }
    }
    carregarLista();
  }, [anoAtual]);

  async function handleGerarPDF(alunoId) {
    setGerandoId(alunoId);
    try {
      const response = await api.get(`/relatorios/aluno/${alunoId}?ano=${anoAtual}`);
      await gerarECompartilharRelatorio(response.data);
    } catch (error) {
      console.error('Erro ao gerar PDF:', error);
      // Se falhar ou estiver testando sem backend, gera com o mock para você testar o PDF
      Alert.alert(
        'Modo Demonstração',
        'Gerando relatório com dados de exemplo.',
        [{ text: 'OK', onPress: () => gerarECompartilharRelatorio(MOCK_DOSSIE_ALUNO) }]
      );
    } finally {
      setGerandoId(null);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>RELATÓRIOS ANUAIS</Text>
        <Text style={styles.headerSubtitle}>Fechamento de Desempenho • {anoAtual}</Text>
      </View>

      {/* Banner do Contador de Fechamento Anual */}
      <View style={[styles.bannerStatus, estaNoPeriodoFinal ? styles.bannerLiberado : styles.bannerAguardando]}>
        {estaNoPeriodoFinal ? (
          <>
            <Text style={styles.bannerTituloLiberado}>✅ PERÍODO OFICIAL LIBERADO</Text>
            <Text style={styles.bannerDesc}>
              Os relatórios finais de {anoAtual} já podem ser emitidos e compartilhados.
            </Text>
          </>
        ) : (
          <>
            <Text style={styles.bannerTituloAguardando}>⏳ FECHAMENTO EM {diasFaltando} DIAS</Text>
            <Text style={styles.bannerDesc}>
              Liberação oficial em 01/11/{anoAtual}. Você ainda pode emitir prévias parciais abaixo.
            </Text>
          </>
        )}
      </View>

      {loadingLista ? (
        <ActivityIndicator size="large" color="#FFD700" style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={alunos}
          keyExtractor={(item) => String(item.aluno_id)}
          contentContainerStyle={{ paddingBottom: 30 }}
          renderItem={({ item }) => (
            <View style={styles.cardAluno}>
              <View style={styles.infoAluno}>
                <Text style={styles.nomeAluno}>{item.aluno_nome}</Text>
                <Text style={styles.detalhesAluno}>
                  Faixa {item.faixa || '-'} • Média: {item.media_final_ano} • Boletins: {item.boletins_enviados}/2
                </Text>
                <View style={[styles.badge, item.status_ano === 'Fechado' ? styles.badgeFechado : styles.badgeParcial]}>
                  <Text style={styles.badgeTexto}>
                    {item.status_ano === 'Fechado' ? 'Ano Completo' : 'Aguardando 2º Semestre'}
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                style={[styles.botaoPdf, !estaNoPeriodoFinal && styles.botaoPdfPrevia]}
                onPress={() => handleGerarPDF(item.aluno_id)}
                disabled={gerandoId === item.aluno_id}
              >
                {gerandoId === item.aluno_id ? (
                  <ActivityIndicator size="small" color="#0A1128" />
                ) : (
                  <Text style={styles.textoBotaoPdf}>
                    {estaNoPeriodoFinal ? '📄 PDF' : '📄 Prévia'}
                  </Text>
                )}
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A1128', padding: 20 },
  header: { marginTop: 20, marginBottom: 16 },
  headerTitle: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
  headerSubtitle: { color: '#AAA', fontSize: 15 },
  bannerStatus: { padding: 14, borderRadius: 12, marginBottom: 20, borderWidth: 1 },
  bannerLiberado: { backgroundColor: '#132A1C', borderColor: '#25D366' },
  bannerAguardando: { backgroundColor: '#161F38', borderColor: '#FFD700' },
  bannerTituloLiberado: { color: '#25D366', fontWeight: 'bold', fontSize: 14, marginBottom: 4 },
  bannerTituloAguardando: { color: '#FFD700', fontWeight: 'bold', fontSize: 14, marginBottom: 4 },
  bannerDesc: { color: '#CBD5E1', fontSize: 13 },
  cardAluno: {
    backgroundColor: '#161F38',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  infoAluno: { flex: 1, paddingRight: 10 },
  nomeAluno: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  detalhesAluno: { color: '#94A3B8', fontSize: 13, marginTop: 4 },
  badge: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6, marginTop: 6 },
  badgeFechado: { backgroundColor: '#1E3A8A' },
  badgeParcial: { backgroundColor: '#334155' },
  badgeTexto: { color: '#FFF', fontSize: 11, fontWeight: '600' },
  botaoPdf: {
    backgroundColor: '#FFD700',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    minWidth: 78,
    alignItems: 'center',
  },
  botaoPdfPrevia: {
    backgroundColor: '#E2E8F0',
  },
  textoBotaoPdf: { color: '#0A1128', fontWeight: 'bold', fontSize: 13 },
});
