import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions, ActivityIndicator } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { MOCK_DASHBOARD } from '../../src/utils/mockData';

const screenWidth = Dimensions.get("window").width;

export default function DashboardAdmin() {
  const [dados, setDados] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregar() {
      try {
        const response = await api.get('/estatisticas/geral');
        setDados(response.data);
      } catch (error) {
        console.error(error);
        setDados(MOCK_DASHBOARD);
      } finally {
        setLoading(false);
      }
    }
    carregar();
  }, []);

  if (loading || !dados) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#FFD700" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Painel Administrativo</Text>
        <Text style={styles.headerSubtitle}>Visão geral das estatísticas</Text>
      </View>

      <View style={styles.row}>
        <View style={styles.cardHalf}>
          <Text style={styles.cardNumero}>{dados.totalAlunos}</Text>
          <Text style={styles.cardLabel}>Total de Alunos</Text>
        </View>
      </View>

      <View style={styles.cardGrafico}>
        <Text style={styles.tituloGrafico}>Rendimento Anual por Aluno</Text>
        <LineChart
          data={{
            labels: dados.rendimentoAnual.map(item => item.nome),
            datasets: [{ data: dados.rendimentoAnual.map(item => item.media) }]
          }}
          width={screenWidth - 40}
          height={220}
          chartConfig={{
            backgroundColor: '#161F38',
            backgroundGradientFrom: '#161F38',
            backgroundGradientTo: '#2A3A5C',

            decimalPlaces: 2,
            color: (opacity = 1) => `rgba(255, 215, 0, ${opacity})`,
            labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
            style: { borderRadius: 16 },
            propsForDots: { r: "6", strokeWidth: "2", stroke: "#FFD700" }
          }}
          style={{ marginVertical: 8, borderRadius: 16 }}
        />
      </View>
      
      <View style={styles.cardFaltas}>
        <Text style={styles.tituloFaltas}>Top 5 Alunos com Mais Faltas</Text>
        {dados.topFaltas.map((aluno, index) => (
          <View key={aluno.id} style={styles.linhaFalta}>
            <Text style={styles.posicao}>{index + 1}</Text>
            <Text style={styles.nomeFalta}>{aluno.nome}</Text>
            <Text style={styles.numeroFalta}>{aluno.faltas}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A1128', padding: 20 },
  header: { marginBottom: 20, marginTop: 20 },
  headerTitle: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
  headerSubtitle: { color: '#AAA', fontSize: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  cardHalf: { backgroundColor: '#161F38', borderRadius: 16, padding: 20, width: '48%', alignItems: 'center' },
  cardNumero: { color: '#FFD700', fontSize: 32, fontWeight: 'bold' },
  cardLabel: { color: '#AAA', fontSize: 14, textAlign: 'center', marginTop: 5 },
  cardGrafico: { backgroundColor: '#161F38', borderRadius: 16, padding: 10, marginBottom: 20, alignItems: 'center' },
  tituloGrafico: { color: '#FFF', fontSize: 14, fontWeight: 'bold', marginBottom: 10, alignSelf: 'flex-start' },
  cardFaltas: { backgroundColor: '#161F38', borderRadius: 16, padding: 20, marginBottom: 20 },
  tituloFaltas: { color: '#E63946', fontSize: 16, fontWeight: 'bold', marginBottom: 15 },
  linhaFalta: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  posicao: { color: '#FFD700', fontWeight: 'bold', fontSize: 16, width: 30 },
  nomeFalta: { color: '#FFF', flex: 1, fontSize: 16 },
  numeroFalta: { color: '#E63946', fontWeight: 'bold', fontSize: 16 }
});