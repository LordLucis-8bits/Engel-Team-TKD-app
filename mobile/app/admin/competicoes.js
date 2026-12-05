import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { MOCK_RANKING } from '../../src/utils/mockData';
import { competicaoService } from '../../src/services/competicaoService';

export default function Competicao() {
  const [ranking, setRanking] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregarRanking() {
      try {
        const response = await competicaoService.listarRanking();
        setRanking(response.data.length > 0 ? response.data : MOCK_RANKING);
      } catch (error) {
        console.error(error);
        setRanking(MOCK_RANKING);
      } finally {
        setLoading(false);
      }
    }
    carregarRanking();
  }, []);

  if (loading) {
    return <ActivityIndicator size="large" color="#00ff15" style={{ flex: 1, backgroundColor: '#0A1128' }} />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>RANKING DE COMPETIÇÕES</Text>
      
      <FlatList
        data={ranking}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item, index }) => (
          <View style={styles.card}>
            <View style={styles.posicao}>
              <Text style={styles.posicaoTexto}>{index + 1}º</Text>
            </View>
            <View style={styles.info}>
              <Text style={styles.nome}>{item.nome}</Text>
              <Text style={styles.detalhe}>{item.colocacao || 'Participante'}</Text>
            </View>
            <View style={styles.pontosContainer}>
              <Text style={styles.pontos}>{item.total_pontos}</Text>
              <Text style={styles.pontosLabel}>pts</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A1128', padding: 20 },
  titulo: { color: '#FFF', fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginVertical: 20 },
  card: { 
    backgroundColor: '#161F38', padding: 15, borderRadius: 12, 
    marginBottom: 12, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#2A3A5C' 
  },
  posicao: { 
    backgroundColor: '#FFD700', width: 40, height: 40, borderRadius: 20, 
    justifyContent: 'center', alignItems: 'center', marginRight: 15 
  },
  posicaoTexto: { color: '#000', fontWeight: 'bold', fontSize: 18 },
  info: { flex: 1 },
  nome: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  detalhe: { color: '#AAA', fontSize: 14 },
  pontosContainer: { alignItems: 'center' },
  pontos: { color: '#25D366', fontSize: 22, fontWeight: 'bold' },
  pontosLabel: { color: '#AAA', fontSize: 12 }
});