import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { reforcoService } from '../../src/services/reforcoService';
import { MOCK_REFORCO } from '../../src/utils/mocksData';

export default function Reforco() {
  const [reforcos, setReforcos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregarReforcos() {
      try {
        const alunoId = await AsyncStorage.getItem('@auth:aluno_id');
        if (!alunoId) {
          Alert.alert('Erro', 'Nenhum atleta vinculado.');
          return;
        }
        const dados = await reforcoService.listarReforcos(alunoId);
        setReforcos(dados.length > 0 ? dados : MOCK_REFORCO);
      } catch (error) {
        console.error('Erro ao buscar reforços:', error);
        setReforcos(MOCK_REFORCO);
      } finally {
        setLoading(false);
      }
    }
    
    carregarReforcos();
  }, []);

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#00E676" />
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
            {item.professor_nome && (
              <Text style={styles.professor}>Professora: {item.professor_nome}</Text>
            )}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0E14', padding: 20 },
  titulo: { color: '#FFF', fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginVertical: 20 },
  card: { 
    backgroundColor: '#151A22', padding: 20, borderRadius: 12, 
    marginBottom: 15, borderLeftWidth: 4, borderLeftColor: '#00E676',
    borderWidth: 1, borderColor: '#1F2937'
  },
  headerCard: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  materia: { color: '#00B0FF', fontSize: 18, fontWeight: 'bold' },
  data: { color: '#8F9BB3', fontSize: 14 },
  textoRelatorio: { color: '#FFF', fontSize: 16, lineHeight: 24 },
  professor: { color: '#8F9BB3', fontSize: 12, marginTop: 10 },
  textoVazio: { color: '#8F9BB3', textAlign: 'center', marginTop: 20, fontSize: 16 }
});