import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Alert } from 'react-native';
import { gerarECompartilharRelatorio } from '../../src/utils/gerarRelatorioPDF';
import { MOCK_DOSSIE_ALUNO } from '../../src/utils/mockData';
import { BotaoRelatorioAnual } from '../../src/components/BotaoRelatorioAnual';

export default function RelatoriosAdmin() {
  const [alunos, setAlunos] = useState([]);
  const [loadingLista, setLoadingLista] = useState(true);
  const [gerandoId, setGerandoId] = useState(null);

  const anoAtual = new Date().getFullYear();

  useEffect(() => {
    async function carregarLista() {
      try {
        const response = await api.get(`/estatisticas/geral?ano=${anoAtual}`);
        setAlunos(response.data.rendimentoAnual || []);
      } catch (error) {
        console.error('Erro ao carregar alunos para relatório:', error);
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
        <Text style={styles.headerSubtitle}>Selecione o atleta para emitir o dossiê ({anoAtual})</Text>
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
              <Text style={styles.nomeAluno}>{item.aluno_nome}</Text>
              <Text style={styles.detalhesAluno}>
                Faixa {item.faixa || '-'} • Média Anual: {item.media_final_ano} • Boletins: {item.boletins_enviados}/2
              </Text>

              <BotaoRelatorioAnual 
                onGerarPDF={() => handleGerarPDF(item.aluno_id)} 
                loading={gerandoId === item.aluno_id} 
              />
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
  cardAluno: {
    backgroundColor: '#161F38',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
  },
  nomeAluno: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  detalhesAluno: { color: '#94A3B8', fontSize: 13, marginTop: 4, marginBottom: 6 },
});
