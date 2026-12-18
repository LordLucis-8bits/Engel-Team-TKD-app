import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions, ActivityIndicator } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { estatisticaService } from '../../src/services/estatisticaService';
import { MOCK_DASHBOARD } from '../../src/utils/mocksData';

const screenWidth = Dimensions.get("window").width;

const CORES = {
  fundo: '#0B0E14',       
  card: '#151A22',       
  borda: '#1F2937',       
  verde: '#00E676',       
  azul: '#00B0FF',       
  texto: '#FFFFFF',      
  subtexto: '#8F9BB3',    
  erro: '#FF4D4F'         
};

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
        <ActivityIndicator size="large" color={CORES.verde} />
        <Text style={{ color: CORES.texto, marginTop: 10 }}>Carregando painel...</Text>
      </View>
    );
  }

  const labelsGrafico = dados.evolucaoEquipe?.labels || ["Sem dados"];
  const valoresGrafico = dados.evolucaoEquipe?.valores || [0];
  const listaAlunos = dados.rendimentoAnual || [];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>PAINEL ADMIN</Text>
        <Text style={styles.headerSubtitle}>Visão Geral da Equipe</Text>
      </View>

      <View style={styles.row}>
        <View style={styles.cardHalf}>
          <Text style={styles.cardNumero}>{dados.totalAlunos || 0}</Text>
          <Text style={styles.cardLabel}>Total de Alunos</Text>
        </View>
        <View style={styles.cardHalf}>
          <Text style={styles.cardNumero}>{dados.presencaMedia ?? 0}%%</Text>
          <Text style={styles.cardLabel}>Presença Média</Text>
        </View>
      </View>
      <View style={styles.cardFull}>
        <Text style={styles.cardNumero}>{dados.mediaGeral ?? 0}</Text>
        <Text style={styles.cardLabel}>Média Geral de Notas</Text>
      </View>

      <View style={styles.cardGrafico}>
        <Text style={styles.tituloGrafico}>EVOLUÇÃO DAS NOTAS DA EQUIPE</Text>
        <LineChart
          data={{
            labels: labelsGrafico,
            datasets: [{ data: valoresGrafico }]
          }}
          width={screenWidth - 60}
          height={220}
          yAxisLabel=""
          yAxisSuffix=""
          fromZero={true}
          chartConfig={{
            backgroundColor: CORES.card,
            backgroundGradientFrom: CORES.card,
            backgroundGradientTo: CORES.card,
            decimalPlaces: 1,
            color: (opacity = 1) => `rgba(0, 230, 118, ${opacity})`,
            labelColor: (opacity = 1) => `rgba(143, 155, 179, ${opacity})`, 
            propsForDots: { r: "6", strokeWidth: "2", stroke: CORES.verde }
          }}
          bezier
          style={{ marginVertical: 8, borderRadius: 16 }}
        />
      </View>

      <View style={styles.cardFaltas}>
        <Text style={styles.tituloFaltas}>LISTA DE PRESENÇAS</Text>
        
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
          <Text style={{ color: CORES.subtexto, textAlign: 'center', marginTop: 10 }}>
            Nenhum boletim lançado neste ano.
          </Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: CORES.fundo, padding: 20 },
  header: { marginBottom: 20, marginTop: 20 },
  headerTitle: { color: CORES.texto, fontSize: 24, fontWeight: 'bold' },
  cardFull: { backgroundColor: CORES.card, borderRadius: 16, padding: 20, marginBottom: 20, alignItems: 'center', borderWidth: 1, borderColor: CORES.borda },
  headerSubtitle: { color: CORES.subtexto, fontSize: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  cardHalf: { backgroundColor: CORES.card, borderRadius: 16, padding: 20, width: '48%', alignItems: 'center', borderWidth: 1, borderColor: CORES.borda },
  cardNumero: { color: CORES.verde, fontSize: 32, fontWeight: 'bold' },
  cardLabel: { color: CORES.subtexto, fontSize: 14, textAlign: 'center', marginTop: 5 },
  cardGrafico: { backgroundColor: CORES.card, borderRadius: 16, padding: 10, marginBottom: 20, alignItems: 'center', borderWidth: 1, borderColor: CORES.borda },
  tituloGrafico: { color: CORES.texto, fontSize: 14, fontWeight: 'bold', marginBottom: 10, alignSelf: 'flex-start' },
  cardFaltas: { backgroundColor: CORES.card, borderRadius: 16, padding: 20, marginBottom: 20, borderWidth: 1, borderColor: CORES.borda },
  tituloFaltas: { color: CORES.azul, fontSize: 16, fontWeight: 'bold', marginBottom: 15 },
  linhaFalta: { flexDirection: 'row', alignItems: 'center', marginBottom: 15, borderBottomWidth: 1, borderBottomColor: CORES.borda, paddingBottom: 10 },
  posicao: { color: CORES.subtexto, fontWeight: 'bold', fontSize: 16, width: 30 },
  nomeFalta: { color: CORES.texto, fontSize: 16, fontWeight: 'bold' },
  subtexto: { color: CORES.subtexto, fontSize: 12, marginTop: 2 },
  nota: { color: CORES.verde, fontWeight: 'bold', fontSize: 18 },
  subtextoFalta: { color: CORES.erro, fontSize: 12, marginTop: 2 }
});