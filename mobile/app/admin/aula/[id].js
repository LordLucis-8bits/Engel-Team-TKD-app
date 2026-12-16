import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { MOCK_ALUNOS_CHAMADA } from '../../../src/utils/mocksData';
import { aulaService } from '../../../src/services/aulaService';

export default function ChamadaAula() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [alunos, setAlunos] = useState([]);
  const [aula, setAula] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregar() {
      try {
        const aulaRes = await aulaService.buscarPorId(id);
        setAula(aulaRes);
        const alunosRes = await aulaService.listarAlunosDaAula(id);
        setAlunos(alunosRes);
      } catch (error) {
        setAlunos(MOCK_ALUNOS_CHAMADA);
        console.error(error);
        Alert.alert('Erro', 'Não foi possível carregar a chamada.');
      } finally {
        setLoading(false);
      }
    }
    carregar();
  }, [id]);

  async function registrarPresenca(alunoId, presente) {
    try {
      await aulaService.registrarPresenca(alunoId, presente);
      setAlunos(alunos.map(a => 
        a.id === alunoId ? { ...a, presente } : a
      ));
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível registrar a presença.');
    }
  }

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#00E676" /></View>;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.titulo}>CHAMADA</Text>
      </View>

      <View style={styles.cardInfo}>
        <Text style={styles.aulaTitulo}>{aula?.titulo}</Text>
        <Text style={styles.aulaData}>{new Date(aula?.data).toLocaleDateString('pt-BR')} • {aula?.tipo_faixa}</Text>
      </View>

      <FlatList
        data={alunos}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.cardAluno}>
            <Text style={styles.nomeAluno}>{item.nome}</Text>
            
            <View style={styles.botoesPresenca}>
              <TouchableOpacity 
                style={[styles.botao, item.presente === true ? styles.botaoPresenteAtivo : styles.botaoInativo]}
                onPress={() => registrarPresenca(item.id, true)}
              >
                <Ionicons name="checkmark" size={20} color={item.presente === true ? '#0B0E14' : '#00E676'} />
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.botao, item.presente === false ? styles.botaoFaltaAtivo : styles.botaoInativo]}
                onPress={() => registrarPresenca(item.id, false)}
              >
                <Ionicons name="close" size={20} color={item.presente === false ? '#FFF' : '#FF4D4F'} />
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Nenhum aluno elegível para esta aula.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0E14', padding: 20 },
  center: { flex: 1, backgroundColor: '#0B0E14', justifyContent: 'center', alignItems: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', marginTop: 20, marginBottom: 20, gap: 15 },
  titulo: { color: '#FFF', fontSize: 22, fontWeight: 'bold' },
  cardInfo: { backgroundColor: '#151A22', padding: 15, borderRadius: 12, marginBottom: 20, borderWidth: 1, borderColor: '#00E676' },
  aulaTitulo: { color: '#00E676', fontSize: 18, fontWeight: 'bold' },
  aulaData: { color: '#8F9BB3', fontSize: 14, marginTop: 5 },
  cardAluno: { backgroundColor: '#151A22', padding: 15, borderRadius: 12, marginBottom: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderWidth: 1, borderColor: '#1F2937' },
  nomeAluno: { color: '#FFF', fontSize: 16, fontWeight: 'bold', flex: 1 },
  botoesPresenca: { flexDirection: 'row', gap: 10 },
  botao: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center', borderWidth: 1 },
  botaoInativo: { borderColor: '#1F2937', backgroundColor: '#0B0E14' },
  botaoPresenteAtivo: { backgroundColor: '#00E676', borderColor: '#00E676' },
  botaoFaltaAtivo: { backgroundColor: '#FF4D4F', borderColor: '#FF4D4F' },
  empty: { color: '#8F9BB3', textAlign: 'center', marginTop: 20 }
});