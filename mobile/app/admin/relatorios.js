import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { relatorioService } from '../../src/services/relatorioService';
import { gerarECompartilharRelatorio } from '../../src/utils/gerarRelatorioPDF';
import { MOCK_RANKING } from '../../src/utils/mockData'; 

export default function RelatoriosAdmin() {
  const [alunos, setAlunos] = useState([]);
  const [loadingLista, setLoadingLista] = useState(true);
  const [gerandoId, setGerandoId] = useState(null);

  const hoje = new Date();
  const anoAtual = hoje.getFullYear();
  const mesAtual = hoje.getMonth();
  const estaNoPeriodoFinal = mesAtual >= 10; 

  const dataLiberacao = new Date(anoAtual, 10, 1);
  const diasFaltando = Math.ceil((dataLiberacao.getTime() - hoje.getTime()) / (1000 * 60 * 60 * 24));

  useEffect(() => {
    async function carregarLista() {
      try {
        const dados = await relatorioService.buscarListaAlunos(anoAtual);
        setAlunos(dados.rendimentoAnual || []);
      } catch (error) {
        console.error('Erro ao carregar lista:', error);
        setAlunos(MOCK_RANKING); 
      } finally {
        setLoadingLista(false);
      }
    }
    carregarLista();
  }, [anoAtual]);

  async function handleGerarPDF(alunoId) {
    setGerandoId(alunoId);
    try {
      const dadosDoRelatorio = await relatorioService.buscarDadosAluno(alunoId);
      await gerarECompartilharRelatorio(dadosDoRelatorio); 
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível gerar o relatório.');
    } finally {
      setGerandoId(null);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>RELATÓRIOS ANUAIS</Text>
        <Text style={styles.headerSubtitle}>Selecione o atleta ({anoAtual})</Text>
      </View>

      <View style={[styles.bannerStatus, estaNoPeriodoFinal ? styles.bannerLiberado : styles.bannerAguardando]}>
        {estaNoPeriodoFinal ? (
          <>
            <Text style={styles.bannerTituloLiberado}>PERÍODO OFICIAL LIBERADO</Text>
            <Text style={styles.bannerDesc}>
              Os relatórios finais de {anoAtual} já podem ser emitidos.
            </Text>
          </>
        ) : (
          <>
            <Text style={styles.bannerTituloAguardando}>FECHAMENTO EM {diasFaltando} DIAS</Text>
            <Text style={styles.bannerDesc}>
              Liberação oficial em 01/11/{anoAtual}. Você pode emitir prévias parciais.
            </Text>
          </>
        )}
      </View>

      {loadingLista ? (
        <ActivityIndicator size="large" color="#00E676" style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={alunos}
          keyExtractor={(item) => String(item.aluno_id || item.id)}
          contentContainerStyle={{ paddingBottom: 30 }}
          renderItem={({ item }) => (
            <View style={styles.cardAluno}>
              <View style={styles.infoAluno}>
                <Text style={styles.nomeAluno}>{item.aluno_nome || item.nome}</Text>
                <Text style={styles.detalhesAluno}>
                  Faixa {item.faixa || '-'} • Média: {item.media_final_ano || item.total_pontos} • Boletins: {item.boletins_enviados || '-'}/2
                </Text>
                <View style={[styles.badge, item.status_ano === 'Fechado' ? styles.badgeFechado : styles.badgeParcial]}>
                  <Text style={styles.badgeTexto}>
                    {item.status_ano === 'Fechado' ? 'Ano Completo' : 'Aguardando 2º Semestre'}
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                style={[styles.botaoPdf, !estaNoPeriodoFinal && styles.botaoPdfPrevia]}
                onPress={() => handleGerarPDF(item.aluno_id || item.id)}
                disabled={gerandoId === (item.aluno_id || item.id)}
              >
                {gerandoId === (item.aluno_id || item.id) ? (
                  <ActivityIndicator size="small" color="#0B0E14" />
                ) : (
                  <Text style={styles.textoBotaoPdf}>
                    {estaNoPeriodoFinal ? 'PDF' : 'Prévia'}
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
  container: { flex: 1, backgroundColor: '#0B0E14', padding: 20 },
  header: { marginTop: 20, marginBottom: 16 },
  headerTitle: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
  headerSubtitle: { color: '#8F9BB3', fontSize: 15 },
  bannerStatus: { padding: 14, borderRadius: 12, marginBottom: 20, borderWidth: 1 },
  bannerLiberado: { backgroundColor: '#132A1C', borderColor: '#00E676' },
  bannerAguardando: { backgroundColor: '#151A22', borderColor: '#00B0FF' },
  bannerTituloLiberado: { color: '#00E676', fontWeight: 'bold', fontSize: 14, marginBottom: 4 },
  bannerTituloAguardando: { color: '#00B0FF', fontWeight: 'bold', fontSize: 14, marginBottom: 4 },
  bannerDesc: { color: '#8F9BB3', fontSize: 13 },
  cardAluno: { backgroundColor: '#151A22', borderRadius: 14, padding: 16, marginBottom: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderWidth: 1, borderColor: '#1F2937' },
  infoAluno: { flex: 1, paddingRight: 10 },
  nomeAluno: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  detalhesAluno: { color: '#8F9BB3', fontSize: 13, marginTop: 4 },
  badge: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6, marginTop: 6 },
  badgeFechado: { backgroundColor: '#00E676' }, // Verde
  badgeParcial: { backgroundColor: '#334155' },
  badgeTexto: { color: '#0B0E14', fontSize: 11, fontWeight: 'bold' },
  botaoPdf: { backgroundColor: '#00E676', paddingVertical: 10, paddingHorizontal: 14, borderRadius: 10, minWidth: 78, alignItems: 'center' }, // Verde
  botaoPdfPrevia: { backgroundColor: '#00B0FF' }, // Azul para prévia
  textoBotaoPdf: { color: '#0B0E14', fontWeight: 'bold', fontSize: 13 },
});