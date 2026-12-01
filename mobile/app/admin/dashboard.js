import React from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get("window").width;

export default function Dashboard() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>PAINEL ADMIN</Text>
        <Text style={styles.headerSubtitle}>Bem-vinda, Lady</Text>
      </View>

      {/* Gráfico de Linha (Evolução da Equipe) */}
      <View style={styles.cardGrafico}>
        <Text style={styles.tituloGrafico}>EVOLUÇÃO DAS NOTAS (EQUIPE)</Text>
        <LineChart
          data={{
            labels: ["1º Bim", "2º Bim", "3º Bim", "4º Bim"],
            datasets: [{ data: [7.2, 7.8, 8.1, 8.9] }]
          }}
          width={screenWidth - 60}
          height={220}
          yAxisLabel=""
          yAxisSuffix=""
          chartConfig={{
            backgroundColor: "#161F38",
            backgroundGradientFrom: "#161F38",
            backgroundGradientTo: "#161F38",
            decimalPlaces: 1,
            color: (opacity = 1) => `rgba(255, 215, 0, ${opacity})`, // Dourado
            labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
            propsForDots: { r: "6", strokeWidth: "2", stroke: "#FFD700" }
          }}
          bezier // Deixa a linha curvada
          style={{ marginVertical: 8, borderRadius: 16 }}
        />
      </View>

      {/* Cards de Resumo */}
      <View style={styles.row}>
        <View style={styles.cardHalf}>
          <Text style={styles.cardNumero}>98</Text>
          <Text style={styles.cardLabel}>Total de Alunos</Text>
        </View>
        <View style={styles.cardHalf}>
          <Text style={styles.cardNumero}>85%</Text>
          <Text style={styles.cardLabel}>Presença no Treino</Text>
        </View>
      </View>

      {/* Alerta de Faltas */}
      <View style={styles.cardAlerta}>
        <Text style={styles.alertaTitulo}>⚠️ TOP 5 FALTAS (MÊS)</Text>
        <Text style={styles.alertaTexto}>1. Pedro Henrique - 7 faltas</Text>
        <Text style={styles.alertaTexto}>2. Ana Clara - 5 faltas</Text>
        <Text style={styles.alertaTexto}>3. Lucas Martins - 4 faltas</Text>
        <Text style={styles.alertaTexto}>4. Maria Eduarda - 4 faltas</Text>
        <Text style={styles.alertaTexto}>5. Gabriel Souza - 3 faltas</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A1128', padding: 20 },
  header: { marginBottom: 20, marginTop: 20 },
  headerTitle: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
  headerSubtitle: { color: '#AAA', fontSize: 16 },
  cardGrafico: { backgroundColor: '#161F38', borderRadius: 16, padding: 15, marginBottom: 20, alignItems: 'center' },
  tituloGrafico: { color: '#FFF', fontSize: 14, fontWeight: 'bold', marginBottom: 10, alignSelf: 'flex-start' },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  cardHalf: { backgroundColor: '#161F38', borderRadius: 16, padding: 20, width: '48%', alignItems: 'center' },
  cardNumero: { color: '#FFD700', fontSize: 32, fontWeight: 'bold' },
  cardLabel: { color: '#AAA', fontSize: 14, textAlign: 'center', marginTop: 5 },
  cardAlerta: { backgroundColor: '#161F38', borderRadius: 16, padding: 20, borderLeftWidth: 4, borderLeftColor: '#E63946', marginBottom: 30 },
  alertaTitulo: { color: '#E63946', fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
  alertaTexto: { color: '#FFF', fontSize: 16, marginBottom: 5 }
});