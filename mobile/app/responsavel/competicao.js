import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api } from '../../src/services/api';
import { MOCK_RANKING } from '../../src/utils/mocksDatas';

export default function CompeticaoPai() {
  const [ranking, setRanking] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alunoId, setAlunoId] = useState(null);

  useEffect(() => {
    async function carregar() {
      try {
        const id = await AsyncStorage.getItem('@auth:aluno_id');
        setAlunoId(id);

        const anoAtual = new Date().getFullYear();
        const response = await api.get(`/competicoes/ranking?ano=${anoAtual}`);
        
        setRanking(response.data.length > 0 ? response.data : MOCK_RANKING);
      } catch (error) {
        console.error('Erro ao buscar ranking:', error);
        setRanking(MOCK_RANKING);
      } finally {
        setLoading(false);
      }
    }
    carregar();
  }, []);

  if (loading) {
    return <View style={styles.center}><ActivityIndicator size="large" color="#FFD700" /></View>;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titulo}>RANKING DE COMPETIÇÕES</Text>
        <Text style={styles.subtitulo}>Temporada {new Date().getFullYear()}</Text>
      </View>

      <FlatList
        data={ranking}
        keyExtractor={item => String(item.id)}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => {
          const isMeuFilho = String(item.id) === String(alunoId); 

          return (
            <View style={[styles.card, isMeuFilho && styles.cardDestaque]}>
              <View style={[styles.posicao, index === 0 && styles.primeiroLugar]}>
                <Text style={styles.posicaoTexto}>{index + 1}º</Text>
              </View>
              
              <View style={styles.info}>
                <Text style={styles.nome}>
                  {item.nome} {isMeuFilho && '⭐'}
                </Text>
                {isMeuFilho && <Text style={styles.labelFilho}>Seu filho</Text>}
              </View>
              
              <View style={styles.pontosContainer}>
                <Text style={styles.pontos}>{item.total_pontos}</Text>
                <Text style={styles.pontosLabel}>pts</Text>
              </View>
            </View>
          );
        }}
        ListEmptyComponent={<Text style={styles.empty}>Nenhuma competição lançada ainda.</Text>}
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
  card: { 
    backgroundColor: '#151A22', padding: 15, borderRadius: 12, marginBottom: 12, 
    flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#1F2937' 
  },
  cardDestaque: { 
    borderColor: '#FFD700', borderWidth: 2, backgroundColor: '#1A1F2E' 
  },
  posicao: { 
    backgroundColor: '#0B0E14', width: 40, height: 40, borderRadius: 20, 
    justifyContent: 'center', alignItems: 'center', marginRight: 15,
    borderWidth: 1, borderColor: '#1F2937'
  },
  primeiroLugar: { backgroundColor: '#FFD700', borderColor: '#FFD700' },
  posicaoTexto: { color: '#FFF', fontWeight: 'bold', fontSize: 18 },
  info: { flex: 1 },
  nome: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  labelFilho: { color: '#FFD700', fontSize: 12, marginTop: 2 },
  pontosContainer: { alignItems: 'center' },
  pontos: { color: '#00E676', fontSize: 22, fontWeight: 'bold' },
  pontosLabel: { color: '#8F9BB3', fontSize: 12 },
  empty: { color: '#8F9BB3', textAlign: 'center', marginTop: 20 }
});