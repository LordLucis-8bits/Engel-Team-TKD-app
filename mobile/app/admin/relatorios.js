import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Alert } from 'react-native';
import { gerarECompartilharRelatorio } from '../../src/utils/gerarRelatorioPDF';
import { BotaoRelatorioAnual } from '../../src/components/BotaoRelatorioAnual';
import { MOCK_DOSSIE_ALUNO } from '../../src/utils/mocksData'; 
import { relatorioService } from '../../src/services/relatorioService';
import { estatisticaService } from '../../src/services/estatisticaService';

export default function RelatoriosAdmin() {
  const [alunos, setAlunos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [gerandoId, setGerandoId] = useState(null);
  
  const anoAtual = new Date().getFullYear();

  useEffect(() => {
    async function carregar() {
      try {
        const dados = await estatisticaService.buscarListaAlunos(anoAtual);
        setAlunos(dados || []);
      } catch (error) {
        setAlunos(MOCK_DOSSIE_ALUNO);
        console.error(error);
        Alert.alert('Erro', 'Não foi possível carregar os alunos.');
      } finally {
        setLoading(false);
      }
    }
    carregar();
  }, [anoAtual]);

  async function handleGerarPDF(alunoId) {
    setGerandoId(alunoId);
    try {
      const dossie = await relatorioService.buscarDossieAluno(alunoId, anoAtual);
      await gerarECompartilharRelatorio(dossie);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível gerar o PDF do aluno.');
    } finally {
      setGerandoId(null);
    }
  }

  async function handleGerarPDFEquipe() {
    setGerandoId('equipe');
    try {
      const dossieEquipe = await relatorioService.buscarDossieEquipe(anoAtual);
      await gerarECompartilharRelatorio(dossieEquipe, true); 
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível gerar o PDF da equipe em geral.');
    } finally {
      setGerandoId(null);
    }
  }

  if (loading) {
    return <View style={styles.center}><ActivityIndicator size="large" color="#00E676" /></View>;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titulo}>RELATÓRIOS ANUAIS</Text>
        <Text style={styles.subtitulo}>Fechamento de {anoAtual}</Text>
      </View>

      <View style={styles.equipeContainer}>
        <Text style={styles.labelEquipe}>Relatório Geral da Equipe</Text>
        <BotaoRelatorioAnual 
          onGerarPDF={handleGerarPDFEquipe} 
          loading={gerandoId === 'equipe'} 
        />
      </View>

      <Text style={styles.labelLista}>Relatórios Individuais</Text>

      <FlatList
        data={alunos}
        keyExtractor={item => String(item.aluno_id)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.info}>
              <Text style={styles.nome}>{item.aluno_nome}</Text>
              <Text style={styles.detalhes}>Média: {item.media_final_ano} • {item.status_ano}</Text>
            </View>
            <View style={{ width: 110 }}>
               <BotaoRelatorioAnual 
                 onGerarPDF={() => handleGerarPDF(item.aluno_id)} 
                 loading={gerandoId === item.aluno_id} 
               />
            </View>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Nenhum aluno encontrado.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0E14', padding: 20 },
  center: { flex: 1, backgroundColor: '#0B0E14', justifyContent: 'center', alignItems: 'center' },
  header: { marginTop: 20, marginBottom: 20 },
  titulo: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
  subtitulo: { color: '#8F9BB3', fontSize: 14, marginTop: 5 },
  
  equipeContainer: { 
    backgroundColor: '#151A22', padding: 15, borderRadius: 12, marginBottom: 30, 
    borderWidth: 1, borderColor: '#00E676' 
  },
  labelEquipe: { color: '#00E676', fontSize: 16, fontWeight: 'bold', marginBottom: 5 },
  
  labelLista: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  card: { 
    backgroundColor: '#151A22', padding: 15, borderRadius: 12, marginBottom: 10, 
    flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#1F2937' 
  },
  info: { flex: 1 },
  nome: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  detalhes: { color: '#8F9BB3', fontSize: 13, marginTop: 4 },
  empty: { color: '#8F9BB3', textAlign: 'center', marginTop: 20 }
});