import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, ActivityIndicator, Alert, Dimensions } from 'react-native';
import { BarChart } from 'react-native-chart-kit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { alunoService } from '../../src/services/alunoService';
import { boletimService } from '../../src/services/boletimService';
import { aulaService } from '../../src/services/aulaService';

const screenWidth = Dimensions.get("window").width;

export default function MeuAtleta() {
  const [aluno, setAluno] = useState(null);
  const [presenca, setPresenca] = useState(null);
  const [boletins, setBoletins] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregarDados() {
      try {
        const alunoId = await AsyncStorage.getItem('@auth:aluno_id');
        
        if (!alunoId) {
          Alert.alert('Erro', 'Nenhum atleta vinculado.');
          return;
        }

        const [dadosAluno, dadosPresenca, dadosBoletins] = await Promise.all([
          alunoService.buscarMeuAtleta(alunoId),
          boletimService.buscarBoletins(alunoId),
          aulaService.buscarPresenca(alunoId)
        ]);

        setAluno(dadosAluno);
        setPresenca(dadosPresenca);
        setBoletins(dadosBoletins);

      } catch (error) {
        console.error(error);
        Alert.alert('Erro', 'Não foi possível carregar os dados.');
      } finally {
        setLoading(false);
      }
    }
    carregarDados();

  }, []);

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#FFD700" />
        <Text style={{ color: '#FFF', marginTop: 10 }}>Carregando atleta...</Text>
      </View>
    );
  }

  if (!aluno) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ color: '#FFF' }}>Atleta não encontrado.</Text>
      </View>
    );
  }

  const labelsBoletim = boletins.map(b => b.periodo.replace(' Bimestre', 'º'));
  const notasBoletim = boletins.map(b => Number(b.media_geral));

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>MEU ATLETA</Text>
      </View>

      <View style={styles.cardAtleta}>
        <Image 
          source={{ uri: aluno.fotoUrl }} 
          style={styles.fotoAtleta} 
        />
        
        {aluno.bolsa_atleta && (
          <View style={styles.seloBolsa}>
            <Text style={styles.seloTexto}>BOLSA ATLETA</Text>
          </View>
        )}
        
        <Text style={styles.nomeAtleta}>{aluno.nome.toUpperCase()}</Text>
        <Text style={styles.detalhesAtleta}>Faixa {aluno.faixa} • {aluno.categoria}</Text>
        
        <View style={styles.badgePresenca}>
          <Text style={styles.textoPresenca}>
            {presenca?.porcentagem || 0}% de Presença ({presenca?.faltas || 0} faltas)
          </Text>
        </View>
      </View>

      <View style={styles.cardGrafico}>
        <Text style={styles.tituloGrafico}>NOTAS DO BOLETIM</Text>
        
        {boletins.length > 0 ? (
          <BarChart
            data={{
              labels: labelsBoletim,
              datasets: [{ data: notasBoletim }] 
            }}
            width={screenWidth - 60}
            height={220}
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
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Nenhum boletim enviado ainda.</Text>
            <Text style={styles.emptySubtext}>As notas aparecerão aqui quando forem lançadas.</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A1128', padding: 20 },
  header: { alignItems: 'center', marginBottom: 20, marginTop: 20 },
  headerTitle: { color: '#FFF', fontSize: 22, fontWeight: 'bold' },
  cardAtleta: {
    backgroundColor: '#161F38', borderRadius: 16, padding: 20,
    alignItems: 'center', marginBottom: 20, borderWidth: 1, borderColor: '#2A3A5C',
  },
  fotoAtleta: { width: 100, height: 100, borderRadius: 50, marginBottom: 10 },
  seloBolsa: {
    backgroundColor: '#FFD700', paddingHorizontal: 10, paddingVertical: 5,
    borderRadius: 20, position: 'absolute', top: 20, left: 20,
  },
  seloTexto: { color: '#000', fontWeight: 'bold', fontSize: 12 },
  nomeAtleta: { color: '#FFF', fontSize: 24, fontWeight: 'bold', marginTop: 10 },
  detalhesAtleta: { color: '#AAA', fontSize: 16, marginBottom: 10 },
  badgePresenca: { backgroundColor: '#E63946', paddingHorizontal: 15, paddingVertical: 5, borderRadius: 20, marginTop: 10 },
  textoPresenca: { color: '#FFF', fontWeight: 'bold', fontSize: 14 },
  cardGrafico: {
    backgroundColor: '#161F38', borderRadius: 16, padding: 15,
    marginBottom: 20, alignItems: 'center', borderWidth: 1, borderColor: '#2A3A5C',
  },
  tituloGrafico: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginBottom: 10, alignSelf: 'flex-start' },
  emptyContainer: { padding: 30, alignItems: 'center' },
  emptyText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  emptySubtext: { color: '#888', fontSize: 14, textAlign: 'center', marginTop: 5 }
});