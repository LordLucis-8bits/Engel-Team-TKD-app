import { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { competicaoService } from '../../src/services/competicaoService';

export default function AdminRankings() {
  const [ranking, setRanking] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    carregarRanking();
  }, []);

  async function carregarRanking() {
    try {
      const response = await competicaoService.listarRanking();
      setRanking(response);
    } catch (error) {
      console.error('Erro ao carregar ranking:', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#FFD700" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Ranking de Competições</Text>
      <Text style={styles.subtitulo}>Temporada {new Date().getFullYear()}</Text>

      <FlatList
        data={ranking}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item, index }) => {
          const posicao = index + 1;
          const medalha = posicao === 1 ? '🥇' : posicao === 2 ? '🥈' : posicao === 3 ? '🥉' : `${posicao}º`;

          return (
            <View style={styles.card}>
              <Text style={styles.posicao}>{medalha}</Text>
              <Text style={styles.nome}>{item.nome}</Text>
              <Text style={styles.pontos}>{item.total_pontos} pts</Text>
            </View>
          );
        }}
        ListEmptyComponent={
          <Text style={styles.vazio}>Nenhuma competição registrada ainda.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A1128', padding: 16, },
  titulo: { color: '#FFF', fontSize: 24, fontWeight: 'bold', marginTop: 10, },
  subtitulo: { color: '#8A9A5B', fontSize: 14, marginBottom: 16, },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1C2541', padding: 14, borderRadius: 12, marginTop: 10, },
  posicao: { fontSize: 20, width: 44, textAlign: 'center', },
  nome: { flex: 1, color: '#FFF', fontSize: 16, marginLeft: 8, },
  pontos: { color: '#FFD700', fontWeight: 'bold', fontSize: 16, },
  vazio: { color: '#AAA', textAlign: 'center', marginTop: 40, },
});