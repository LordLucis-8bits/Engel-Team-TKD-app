import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, ActivityIndicator, TextInput } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { alunoService } from '../../src/services/alunoService';
import { MOCK_ALUNOS } from '../../src/utils/mocksData';

export default function AlunosAdmin() {
  const [alunos, setAlunos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busca, setBusca] = useState('');
  const router = useRouter();

  useFocusEffect(
    useCallback(() => {
      async function carregarAlunos() {
        try {
          const dados = await alunoService.listarAlunos();
          setAlunos(dados);
        } catch (error) {
          console.error('Erro ao buscar alunos:', error);
          setAlunos(MOCK_ALUNOS);
        } finally {
          setLoading(false);
        }
      }
    carregarAlunos();
  }, [])
);

  const alunosFiltrados = alunos.filter(a => 
    a.nome.toLowerCase().includes(busca.toLowerCase())
  );

  if (loading) {
    return <View style={styles.center}><ActivityIndicator size="large" color="#00E676" /></View>;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titulo}>ALUNOS</Text>
        <Text style={styles.subtitulo}>Total: {alunos.length}</Text>
      </View>

      <TextInput
        style={styles.inputBusca}
        placeholder="Buscar aluno..."
        placeholderTextColor="#8F9BB3"
        value={busca}
        onChangeText={setBusca}
      />

      <FlatList
        data={alunosFiltrados}
        keyExtractor={item => String(item.id)}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card}
            onPress={() => router.push(`/admin/aluno/${item.id}`)}
          >
            <Image 
              source={{ uri: item.fotoUrl }} 
              style={styles.foto} 
            />
            <View style={styles.info}>
              <Text style={styles.nome}>{item.nome}</Text>
              <Text style={styles.detalhes}>Faixa {item.faixa}</Text>
              <Text style={styles.detalhes}>Data de Nascimento {item.dataNascimento}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#00E676" />
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Nenhum aluno encontrado.</Text>}
      />

      <TouchableOpacity 
        style={styles.botaoFlutuante} 
        onPress={() => router.push('/admin/aluno/novo')}
      >
        <Ionicons name="add" size={30} color="#0B0E14" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0E14', padding: 20 },
  center: { flex: 1, backgroundColor: '#0B0E14', justifyContent: 'center', alignItems: 'center' },
  header: { marginTop: 20, marginBottom: 15, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  titulo: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
  subtitulo: { color: '#8F9BB3', fontSize: 16 },
  inputBusca: { backgroundColor: '#151A22', color: '#FFF', borderRadius: 8, padding: 12, marginBottom: 20, borderWidth: 1, borderColor: '#1F2937' },
  card: { backgroundColor: '#151A22', padding: 15, borderRadius: 12, marginBottom: 12, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#1F2937' },
  foto: { width: 60, height: 60, borderRadius: 30, marginRight: 15, borderWidth: 1, borderColor: '#1F2937' },
  info: { flex: 1 },
  nome: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  detalhes: { color: '#8F9BB3', fontSize: 14, marginTop: 4 },
  empty: { color: '#8F9BB3', textAlign: 'center', marginTop: 20 },
  botaoFlutuante: { position: 'absolute', bottom: 20, right: 20, backgroundColor: '#00E676', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', elevation: 5 }
});