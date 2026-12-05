import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useLocalSearchParams } from 'expo-router';
import { alunoService } from '../../services/alunoService';
import { MOCK_REFORCO } from '../../utils/mocksData';

export default function Reforco() {
  const [reforcos, setReforcos] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const { id } = useLocalSearchParams();

  const alunoId = id || 1;

  useEffect(() => {
    async function carregarReforcos() {
      try {
        const alunoId = await AsyncStorage.getItem('@auth:aluno_id');
        const dados = await alunoService.buscarReforcos(alunoId);
        setReforcos(dados.length > 0 ? dados : MOCK_REFORCO);
      } catch (error) {
        setReforcos(MOCK_REFORCO);
      } finally {
        setLoading(false);
      }
    }
    
    carregarReforcos();
  }, [alunoId]);

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#09ff00" />
        <Text style={{ color: '#FFF', marginTop: 10 }}>Buscando reforços...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>REFORÇO ESCOLAR</Text>
      
      <FlatList
        data={reforcos}
        keyExtractor={item => String(item.id)}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.textoVazio}>
            Nenhum lançamento de reforço encontrado.
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.headerCard}>
              <Text style={styles.materia}>{item.materia}</Text>
              <Text style={styles.data}>
                {new Date(item.data_lancamento).toLocaleDateString('pt-BR')}
              </Text>
            </View>
            <Text style={styles.textoRelatorio}>{item.evolucao}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#072997', padding: 20 },
  titulo: { color: '#FFF', fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginVertical: 20 },
  card: { 
    backgroundColor: '#161F38', padding: 20, borderRadius: 12, 
    marginBottom: 15, borderLeftWidth: 4, borderLeftColor: '#15ff00' 
  },
  headerCard: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  materia: { color: '#FFD700', fontSize: 18, fontWeight: 'bold' },
  data: { color: '#888', fontSize: 14 },
  textoRelatorio: { color: '#FFF', fontSize: 16, lineHeight: 24 },
  textoVazio: { color: '#888', textAlign: 'center', marginTop: 20, fontSize: 16 }
});