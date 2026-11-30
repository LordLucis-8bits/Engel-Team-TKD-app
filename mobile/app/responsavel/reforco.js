import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useLocalSearchParams } from 'expo-router';
import { api } from '../../src/services/api';

export default function Reforco() {
  const [reforcos, setReforcos] = useState([]);
  const [loading, setLoading] = useState(true);
  
  //Pega o ID do aluno que foi passado na URL(/responsavel/reforco?id=1)
  const { id } = useLocalSearchParams();

  const alunoId = id || 1;

  useEffect(() => {
    async function carregarReforcos() {
      try {
        const token = await AsyncStorage.getItem('@auth:token');
        
        if (!token) {
          Alert.alert('Erro', 'Sessão expirada. Faça login novamente.');
          return;
        }

        const response = await api.get(`/reforcos/aluno/${alunoId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        setReforcos(response.data);
      } catch (error) {
        console.error('Erro ao buscar reforços:', error);
        if (error.response?.status !== 404) {
          Alert.alert('Erro', 'Não foi possível carregar os dados do reforço.');
        }
      } finally {
        setLoading(false);
      }
    }
    
    carregarReforcos();
  }, [alunoId]);

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#FFD700" />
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
  container: { flex: 1, backgroundColor: '#0A1128', padding: 20 },
  titulo: { color: '#FFF', fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginVertical: 20 },
  card: { 
    backgroundColor: '#161F38', padding: 20, borderRadius: 12, 
    marginBottom: 15, borderLeftWidth: 4, borderLeftColor: '#FFD700' 
  },
  headerCard: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  materia: { color: '#FFD700', fontSize: 18, fontWeight: 'bold' },
  data: { color: '#888', fontSize: 14 },
  textoRelatorio: { color: '#FFF', fontSize: 16, lineHeight: 24 },
  textoVazio: { color: '#888', textAlign: 'center', marginTop: 20, fontSize: 16 }
});