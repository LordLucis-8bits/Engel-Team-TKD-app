import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { MOCK_RANKING } from '../../src/utils/mocksData';
import { competicaoService } from '../../src/services/competicaoService';

export default function CompeticoesAdmin() {
  const router = useRouter();
  const [competicoes, setCompeticoes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregar() {
      try {
        const response = await competicaoService.listarRanking();
        setCompeticoes(response || []);
      } catch (error) {
        console.error('Erro ao listar ranking:', error);
        setCompeticoes(MOCK_RANKING);
      } finally {
        setLoading(false);
      }
    }
    carregar();
  }, []);

  if (loading) return <ActivityIndicator size="large" color="#FFD700" style={{ flex: 1, backgroundColor: '#0B0E14' }} />;

  return (
  <View style={styles.container}>
    <View style={styles.header}>
      <Text style={styles.titulo}>COMPETIÇÕES</Text>
    </View>

    <FlatList
      data={competicoes}
      keyExtractor={item => String(item.aluno_id || item.id)}
      renderItem={({ item }) => (
        <TouchableOpacity 
          style={styles.card}
          onPress={() => router.push(`/admin/competicao/${item.aluno_id || item.id}`)}
        >
          <View style={styles.info}>
             {item.faixa} • {item.total_pontos} pts • {item.total_campeonatos} campeonatos
            <Text style={styles.detalhes}>
              {item.aluno_nome || 'Aluno'} • {item.colocacao}º Lugar • {item.pontos} pts
            </Text>
          </View>
        <Ionicons name="chevron-forward" size={20} color="#FFD700" />
        </TouchableOpacity>
      )}
      ListEmptyComponent={<Text style={styles.empty}>Nenhuma competição lançada.</Text>}
    />

    <TouchableOpacity 
      style={styles.botaoFlutuante} 
      onPress={() => router.push('/admin/competicao/nova')}
    >
      <Ionicons name="add" size={30} color="#0B0E14" />
    </TouchableOpacity>
  </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0E14', padding: 20 },
  header: { marginTop: 20, marginBottom: 20 },
  titulo: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
  card: { backgroundColor: '#151A22', padding: 15, borderRadius: 12, marginBottom: 12, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#1F2937' },
  info: { flex: 1 },
  nome: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  detalhes: { color: '#8F9BB3', fontSize: 14, marginTop: 4 },
  empty: { color: '#8F9BB3', textAlign: 'center', marginTop: 20 },
  botaoFlutuante: { position: 'absolute', bottom: 20, right: 20, backgroundColor: '#FFD700', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', elevation: 5 }
});