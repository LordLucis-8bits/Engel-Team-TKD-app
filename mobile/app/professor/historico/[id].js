import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { reforcoService } from '../../../src/services/reforcoService';

export default function HistoricoReforcos() {
  const { id, nome } = useLocalSearchParams(); 
  const router = useRouter();
  const [reforcos, setReforcos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregar() {
      try {
        const response = await reforcoService.listarReforcos(id);
        setReforcos(response);
      } catch (error) {
        console.error(error);
        Alert.alert('Erro', 'Não foi possível carregar o histórico.');
      } finally {
        setLoading(false);
      }
    }
    carregar();
  }, [id]);

  async function handleDeletar(reforcoId) {
    Alert.alert(
      'Excluir Lançamento',
      'Tem certeza que deseja excluir este reforço?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Excluir', 
          style: 'destructive',
          onPress: async () => {
            try {
              await reforcoService.deletarReforcos(id);
              setReforcos(reforcos.filter(r => r.id !== reforcoId));
              Alert.alert('Sucesso', 'Lançamento excluído.');
            } catch (error) {
              Alert.alert('Erro', 'Não foi possível excluir.');
            }
          }
        }
      ]
    );
  }

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#00B0FF" /></View>;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.botaoVoltar}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.titulo}>HISTÓRICO DE REFORÇO</Text>
      </View>

      <Text style={styles.alunoNome}>Aluno: {nome}</Text>

      <FlatList
        data={reforcos}
        keyExtractor={item => String(item.id)}
        ListEmptyComponent={<Text style={styles.empty}>Nenhum lançamento ainda.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.materia}>{item.materia}</Text>
              <TouchableOpacity onPress={() => handleDeletar(item.id)}>
                <Ionicons name="trash" size={20} color="#FF4D4F" />
              </TouchableOpacity>
            </View>
            <Text style={styles.evolucao}>{item.evolucao}</Text>
            <Text style={styles.data}>{new Date(item.data_lancamento).toLocaleDateString('pt-BR')}</Text>
          </View>
        )}
      />

      <TouchableOpacity 
        style={styles.botaoNovo} 
        onPress={() => router.push(`/professor/lancar/${id}?nome=${encodeURIComponent(nome)}`)}
      >
        <Ionicons name="add" size={24} color="#0B0E14" />
        <Text style={styles.textoBotao}>NOVO LANÇAMENTO</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0E14', padding: 20 },
  center: { flex: 1, backgroundColor: '#0B0E14', justifyContent: 'center', alignItems: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', marginTop: 20, marginBottom: 10 },
  botaoVoltar: { marginRight: 15 },
  titulo: { color: '#FFF', fontSize: 20, fontWeight: 'bold' },
  alunoNome: { color: '#00B0FF', fontSize: 16, fontWeight: 'bold', marginBottom: 20 },
  card: { 
    backgroundColor: '#151A22', padding: 15, borderRadius: 12, marginBottom: 10, 
    borderWidth: 1, borderColor: '#1F2937' 
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  materia: { color: '#00E676', fontSize: 16, fontWeight: 'bold' },
  evolucao: { color: '#FFF', fontSize: 14, marginTop: 5, lineHeight: 20 },
  data: { color: '#8F9BB3', fontSize: 12, marginTop: 8 },
  empty: { color: '#8F9BB3', textAlign: 'center', marginTop: 20 },
  botaoNovo: { 
    backgroundColor: '#00B0FF', flexDirection: 'row', padding: 15, borderRadius: 12, 
    alignItems: 'center', justifyContent: 'center', marginTop: 20 
  },
  textoBotao: { color: '#0B0E14', fontWeight: 'bold', fontSize: 16, marginLeft: 8 }
});