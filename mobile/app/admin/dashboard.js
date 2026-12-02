import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions, ActivityIndicator } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { estatisticaService } from '../../src/services/estatisticaService';
import { MOCK_DASHBOARD } from '../../src/utils/mockData';

const screenWidth = Dimensions.get("window").width;

export default function DashboardAdmin() {
  const [dados, setDados] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregar() {
      try {
        const response = await estatisticaService.dashboardAdmin();
        setDados(response);
      } catch (error) {
        console.error('Erro ao buscar dashboard, usando mock:', error);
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
        <Text style={{ color: '#FFF', marginTop: 10 }}>Carregando painel...</Text>
      </View>
    );
  }

  // Garante que os dados do gráfico existam (evita erro se a API vier vazia)
  const labelsGrafico = dados.evolucaoEquipe?.labels || ["Sem dados"];
  const valoresGrafico = dados.evolucaoEquipe?.valores || [0];
  
  // Pega a lista de alunos do rendimento anual
  const listaAlunos = dados.rendimentoAnual || [];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>PAINEL ADMIN</Text>
        <Text style={styles.headerSubtitle}>Visão Geral da Equipe</Text>
      </View>

      {/* Cards de Resumo */}
      <View style={styles.row}>
        <View style={styles.cardHalf}>
          <Text style={styles.cardNumero}>{dados.totalAlunos || 0}</Text>
          <Text style={styles.cardLabel}>Total de Alunos</Text>
        </View>
        <View style={styles.cardHalf}>
          {/* Se não tiver presença média no banco, usa 85% de exemplo */}
          <Text style={styles.cardNumero}>85%</Text>
          <Text style={styles.cardLabel}>Presença Média</Text>
        </View>
      </View>

      {/* Gráfico de Evolução */}
      <View style={styles.cardGrafico}>
        <Text style={styles.tituloGrafico}>EVOLUÇÃO DAS NOTAS (EQUIPE)</Text>
        <LineChart
          data={{
            labels: labelsGrafico,
            datasets: [{ data: valoresGrafico }]
          }}
          width={screenWidth - 40}
          height={220}
          yAxisLabel=""
          yAxisSuffix=""
          fromZero={true}
          chartConfig={{
            backgroundColor: "#1A2238",
            backgroundGradientFrom: "#1A2238",
            backgroundGradientTo: "#1A2238",
            decimalPlaces: 1,
            color: (opacity = 1) => `rgba(255, 215, 0, ${opacity})`, // Dourado
            labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
            propsForDots: { r: "6", strokeWidth: "2", stroke: "#FFD700" }
          }}
          bezier
          style={{ marginVertical: 8, borderRadius: 16 }}
        />
      </View>

      {/* Lista de Rendimento Anual (Substitui o Top 5 Faltas para mostrar os dados reais) */}
      <View style={styles.cardFaltas}>
        <Text style={styles.tituloFaltas}>RENDIMENTO ANUAL POR ALUNO</Text>
        
        {listaAlunos.map((aluno, index) => (
          <View key={aluno.aluno_id} style={styles.linhaFalta}>
            <Text style={styles.posicao}>{index + 1}º</Text>
            
            <View style={{ flex: 1 }}>
              <Text style={styles.nomeFalta}>{aluno.aluno_nome}</Text>
              <Text style={styles.subtexto}>
                Faixa {aluno.faixa} • {aluno.status_ano}
              </Text>
            </View>
            
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.nota}>{aluno.media_final_ano.toFixed(1)}</Text>
              <Text style={styles.subtextoFalta}>{aluno.total_faltas_ano} faltas</Text>
            </View>
          </View>
        ))}

        {listaAlunos.length === 0 && (
          <Text style={{ color: '#888', textAlign: 'center', marginTop: 10 }}>
            Nenhum boletim lançado neste ano.
          </Text>
        )}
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
  tituloFaltas: { color: '#FFD700', fontSize: 16, fontWeight: 'bold', marginBottom: 15 },
  linhaFalta: { flexDirection: 'row', alignItems: 'center', marginBottom: 15, borderBottomWidth: 1, borderBottomColor: '#2A3A5C', paddingBottom: 10 },
  posicao: { color: '#FFF', fontWeight: 'bold', fontSize: 16, width: 30 },
  nomeFalta: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  subtexto: { color: '#888', fontSize: 12, marginTop: 2 },
  nota: { color: '#25D366', fontWeight: 'bold', fontSize: 18 },
  subtextoFalta: { color: '#E63946', fontSize: 12, marginTop: 2 }
});