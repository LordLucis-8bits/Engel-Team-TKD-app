import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

export default function Ranking() {
  const ranking = [
    { id: '1', nome: 'Lucas Martins', pontos: 350, posicao: '1º' },
    { id: '2', nome: 'Maria Eduarda', pontos: 280, posicao: '2º' },
    { id: '3', nome: 'João Pedro', pontos: 210, posicao: '3º' },
    { id: '4', nome: 'Ana Clara', pontos: 150, posicao: '4º' },
    { id: '5', nome: 'Pedro Henrique', pontos: 120, posicao: '5º' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>RANKING DE COMPETIÇÕES</Text>
      <Text style={styles.subtitulo}>Temporada 2026</Text>

      <FlatList
        data={ranking}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.posicao}>{item.posicao}</Text>
            <Text style={styles.nome}>{item.nome}</Text>
            <Text style={styles.pontos}>{item.pontos} pts</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A1128', padding: 20 },
  titulo: { color: '#FFF', fontSize: 24, fontWeight: 'bold', marginTop: 20 },
  subtitulo: { color: '#AAA', fontSize: 16, marginBottom: 20 },
  card: { backgroundColor: '#161F38', padding: 20, borderRadius: 12, flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  posicao: { fontSize: 24, fontWeight: 'bold', width: 40 },
  nome: { color: '#FFF', fontSize: 18, fontWeight: 'bold', flex: 1 },
  pontos: { color: '#FFD700', fontSize: 18, fontWeight: 'bold' }
});