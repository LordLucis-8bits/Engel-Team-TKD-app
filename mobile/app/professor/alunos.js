import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { alunoService } from '../../src/services/alunoService';
import { MOCK_ALUNOS_PROFESSOR } from '../../src/utils/mocksDatas';

export default function AlunosProfessor() {
  const router = useRouter();
  const [alunos, setAlunos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregar() {
      try {
        const response = await alunoService.listarAlunos();
        setAlunos(response.data);
      } catch (error) {
        console.error('Erro ao buscar alunos:', error);
        setAlunos(MOCK_ALUNOS_PROFESSOR);
      } finally {
        setLoading(false);
      }
    }
    carregar();
  }, []);

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#00B0FF" /></View>;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titulo}>MEUS ALUNOS</Text>
        <Text style={styles.subtitulo}>Escolha um aluno para lançar a evolução</Text>
      </View>

      <FlatList
        data={alunos}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card}
            onPress={() => router.push(`/professor/historico/${item.id}?nome=${encodeURIComponent(item.nome)}`)}
          >
            <View style={styles.info}>
              <Text style={styles.nome}>{item.nome}</Text>
              <Text style={styles.detalhes}>Faixa {item.faixa}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#00B0FF" />
          </TouchableOpacity>
        )}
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
  card: { backgroundColor: '#151A22', padding: 15, borderRadius: 12, marginBottom: 12, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#1F2937' },
  info: { flex: 1 },
  nome: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  detalhes: { color: '#8F9BB3', fontSize: 14, marginTop: 4 },
});