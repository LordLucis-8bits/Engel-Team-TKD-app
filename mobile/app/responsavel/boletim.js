import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { BarChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get("window").width;

export default function Boletim() {
  const notas = {
    portugues: [7.0, 8.0],
    matematica: [6.5, 7.5],
    ciencias: [8.0, 9.0],
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>BOLETIM ESCOLAR</Text>
      
      <View style={styles.cardResumo}>
        <Text style={styles.resumoTexto}>Média Geral: <Text style={styles.destaque}>7.8</Text></Text>
        <Text style={styles.resumoTexto}>Faltas: <Text style={styles.alerta}>2</Text></Text>
      </View>

      <View style={styles.cardGrafico}>
        <Text style={styles.subtitulo}>Evolução por Matéria</Text>
        <BarChart
          data={{
            labels: ["Port", "Mat", "Cien"],
            datasets: [
              { data: [7.0, 6.5, 8.0], color: (opacity = 1) => `rgba(255, 215, 0, ${opacity})` }, // Dourado (1º Bim)
              { data: [8.0, 7.5, 9.0], color: (opacity = 1) => `rgba(37, 211, 102, ${opacity})` }  // Verde (2º Bim)
            ]
          }}
          width={screenWidth - 60}
          height={220}
          yAxisLabel=""
          chartConfig={{
            backgroundColor: "#161F38",
            backgroundGradientFrom: "#161F38",
            backgroundGradientTo: "#161F38",
            decimalPlaces: 1,
            color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
            labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
          }}
          style={{ marginVertical: 8, borderRadius: 16 }}
        />
      </View>

      <TouchableOpacity style={styles.botaoAnexar}>
        <Text style={styles.textoBotao}>📸 ANEXAR FOTO DO BOLETIM</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A1128', padding: 20 },
  titulo: { color: '#FFF', fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginVertical: 20 },
  cardResumo: { backgroundColor: '#161F38', padding: 20, borderRadius: 12, flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  resumoTexto: { color: '#FFF', fontSize: 16 },
  destaque: { color: '#25D366', fontWeight: 'bold', fontSize: 20 },
  alerta: { color: '#E63946', fontWeight: 'bold', fontSize: 20 },
  cardGrafico: { backgroundColor: '#161F38', padding: 15, borderRadius: 12, marginBottom: 20, alignItems: 'center' },
  subtitulo: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginBottom: 10, alignSelf: 'flex-start' },
  botaoAnexar: { backgroundColor: '#25D366', padding: 18, borderRadius: 12, alignItems: 'center', marginBottom: 30 },
  textoBotao: { color: '#FFF', fontSize: 16, fontWeight: 'bold' }
});