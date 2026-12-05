import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions, ActivityIndicator, Alert } from 'react-native';
import { BarChart } from 'react-native-chart-kit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { alunoService } from '../../src/services/alunoService';
import { MOCK_BOLETIM } from '../../src/utils/mocksData';

const screenWidth = Dimensions.get("window").width;

export default function Boletim() {
  const [boletins, setBoletins] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregarBoletim() {
      try {
        const alunoId = await AsyncStorage.getItem('@auth:aluno_id');
        const dados = await alunoService.buscarBoletins(alunoId);
        
        setBoletins(dados.length > 0 ? dados : MOCK_BOLETIM);
      } catch (error) {
        Alert.alert("Erro", "Não foi possível carregar os boletins.");
        setBoletins(MOCK_BOLETIM);
      } finally {
        setLoading(false);
      }
    }
    carregarBoletim();
  
  }, []);

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#15ff00" />
      </View>
    );
  }

  const labels = boletins.map(b => b.periodo.replace(' Bimestre', 'º')); 
  const notas = boletins.map(b => Number(b.media_geral));

  if (boletins.length === 0) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ color: '#FFF' }}>Nenhum boletim enviado ainda.</Text>
      </View>
    );
  }

  //Calcula a média geral
  const mediaGeral = notas.reduce((a, b) => a + b, 0) / notas.length;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>BOLETIM ESCOLAR</Text>
      
      <View style={styles.cardResumo}>
        <Text style={styles.resumoTexto}>Média Geral: <Text style={styles.destaque}>{mediaGeral.toFixed(1)}</Text></Text>
        <Text style={styles.resumoTexto}>Faltas: <Text style={styles.alerta}>{boletins[boletins.length - 1]?.faltas_escolares || 0}</Text></Text>
      </View>

      <View style={styles.cardGrafico}>
        <Text style={styles.subtitulo}>Evolução Bimestral</Text>
        <BarChart
          data={{
            labels: labels,
            datasets: [{ data: notas }]
          }}
          width={screenWidth - 60}
          height={220}
          yAxisLabel=""
          chartConfig={{
            backgroundColor: "#161F38",
            backgroundGradientFrom: "#161F38",
            backgroundGradientTo: "#161F38",
            decimalPlaces: 1,
            color: (opacity = 1) => `rgba(255, 215, 0, ${opacity})`,
            labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
            barPercentage: 0.6,
          }}
          style={{ marginVertical: 8, borderRadius: 16 }}
        />
      </View>

      <TouchableOpacity style={styles.botaoAnexar}>
        <Text style={styles.textoBotao}>ANEXAR NOVO BOLETIM</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A1128', padding: 20 },
  titulo: { color: '#FFF', fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginVertical: 20 },
  cardResumo: { backgroundColor: '#0f359c', padding: 20, borderRadius: 12, flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  resumoTexto: { color: '#FFF', fontSize: 16 },
  destaque: { color: '#25D366', fontWeight: 'bold', fontSize: 20 },
  alerta: { color: '#E63946', fontWeight: 'bold', fontSize: 20 },
  cardGrafico: { backgroundColor: '#0b38b3', padding: 15, borderRadius: 12, marginBottom: 20, alignItems: 'center' },
  subtitulo: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginBottom: 10, alignSelf: 'flex-start' },
  botaoAnexar: { backgroundColor: '#25D366', padding: 18, borderRadius: 12, alignItems: 'center', marginBottom: 30 },
  textoBotao: { color: '#FFF', fontSize: 16, fontWeight: 'bold' }
});