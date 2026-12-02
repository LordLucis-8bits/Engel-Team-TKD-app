import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image, ActivityIndicator, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { adminService } from '../../src/services/adminService';
import { MOCK_ALUNOS } from '../../src/utils/mockData';

export default function DetalhesAluno() {
  const { id } = useLocalSearchParams(); 
  const [aluno, setAluno] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregarAluno() {
      try {
       const dados = await adminService.listarAlunos();
       setAluno(dados.find(a => a.id === parseInt(id))); 
      } catch (error) {
        console.error(error);
        setAluno(MOCK_ALUNOS);
      } finally {
        setLoading(false);
      }
    }
    carregarAluno();
  }, [id]);

  if (loading) {
    return <ActivityIndicator size="large" color="#FFD700" style={{ flex: 1, backgroundColor: '#0A1128' }} />;
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Image source={{ uri: aluno?.fotoUrl }} style={styles.foto} />
        <Text style={styles.nome}>{aluno?.nome}</Text>
        <Text style={styles.info}>Faixa {aluno?.faixa} • {aluno?.categoria}</Text>
        
        <View style={styles.detalhes}>
          <Text style={styles.label}>Escola: <Text style={styles.valor}>{aluno?.escola || 'Não informada'}</Text></Text>
          <Text style={styles.label}>Bolsa Atleta: <Text style={styles.valor}>{aluno?.bolsa_atleta ? 'Sim' : 'Não'}</Text></Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A1128', padding: 20 },
  card: { backgroundColor: '#161F38', padding: 20, borderRadius: 16, alignItems: 'center', marginTop: 20 },
  foto: { width: 120, height: 120, borderRadius: 60, marginBottom: 15 },
  nome: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
  info: { color: '#FFD700', fontSize: 16, marginBottom: 20 },
  detalhes: { width: '100%', marginTop: 10 },
  label: { color: '#AAA', fontSize: 16, marginBottom: 10 },
  valor: { color: '#FFF', fontWeight: 'bold' }
});