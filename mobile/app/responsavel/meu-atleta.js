import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, ActivityIndicator, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api } from '../../src/services/api';

export default function MeuAtleta() {
  const [aluno, setAluno] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregarDados() {
      try {
        const token = await AsyncStorage.getItem('@auth:token');
        
        const response = await api.get('/alunos/meus-filhos', {
          headers: { Authorization: `Bearer ${token}` }
        });

        if (response.data && response.data.length > 0) {
          setAluno(response.data[0]);
        } else {
          Alert.alert('Aviso', 'Nenhum atleta vinculado à sua conta.');
        }
      } catch (error) {
        console.error(error);
        Alert.alert('Erro', 'Não foi possível carregar os dados do atleta.');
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

  if (!aluno) return null;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.cardAtleta}>
        <Image 
          source={{ uri: aluno.fotoUrl }} 
          style={styles.fotoAtleta} 
        />
        <Text style={styles.nomeAtleta}>{aluno.nome.toUpperCase()}</Text>
        <Text style={styles.detalhesAtleta}>Faixa {aluno.faixa} • {aluno.categoria}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A1128', padding: 20 },
  header: { alignItems: 'center', marginBottom: 20, marginTop: 20 },
  headerTitle: { color: '#FFF', fontSize: 22, fontWeight: 'bold' },
  cardAtleta: { backgroundColor: '#161F38', borderRadius: 16, padding: 20, alignItems: 'center', marginBottom: 20, borderWidth: 1, borderColor: '#2A3A5C', },
  fotoAtleta: { width: 100, height: 100, borderRadius: 50, marginBottom: 10 },
  seloBolsa: { backgroundColor: '#FFD700', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20, position: 'absolute', top: 20, left: 20, },
  seloTexto: { color: '#000', fontWeight: 'bold', fontSize: 12 },
  nomeAtleta: { color: '#FFF', fontSize: 24, fontWeight: 'bold', marginTop: 10 },
  detalhesAtleta: { color: '#AAA', fontSize: 16, marginBottom: 10 },
  badgePresenca: { backgroundColor: '#E63946', paddingHorizontal: 15, paddingVertical: 5, borderRadius: 20 },
  textoPresenca: { color: '#FFF', fontWeight: 'bold', fontSize: 14 },
  cardGrafico: { backgroundColor: '#161F38', borderRadius: 16, padding: 15, marginBottom: 20, alignItems: 'center', borderWidth: 1, borderColor: '#2A3A5C', },
  tituloGrafico: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginBottom: 10, alignSelf: 'flex-start' },
});