import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';

export default function Alunos() {
  const alunos = [
    { id: '1', nome: 'João Pedro', faixa: 'Azul', categoria: 'Infantil', foto: 'https://cdn-icons-png.flaticon.com/512/149/149071.png' },
    { id: '2', nome: 'Maria Eduarda', faixa: 'Verde', categoria: 'Juvenil', foto: 'https://cdn-icons-png.flaticon.com/512/4140/4140047.png' },
    { id: '3', nome: 'Lucas Martins', faixa: 'Preta', categoria: 'Adulto', foto: 'https://cdn-icons-png.flaticon.com/512/4140/4140048.png' },
    { id: '4', nome: 'Ana Clara', faixa: 'Amarela', categoria: 'Infantil', foto: 'https://cdn-icons-png.flaticon.com/512/149/149071.png' },
    { id: '5', nome: 'Pedro Henrique', faixa: 'Azul', categoria: 'Juvenil', foto: 'https://cdn-icons-png.flaticon.com/512/4140/4140047.png' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>GESTÃO DE ALUNOS</Text>
      <Text style={styles.subtitulo}>Total: 98 atletas ativos</Text>

      <FlatList
        data={alunos}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}>
            <Image source={{ uri: item.foto }} style={styles.foto} />
            <View style={styles.info}>
              <Text style={styles.nome}>{item.nome}</Text>
              <Text style={styles.detalhes}>Faixa {item.faixa} • {item.categoria}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A1128', padding: 20 },
  titulo: { color: '#FFF', fontSize: 24, fontWeight: 'bold', marginTop: 20 },
  subtitulo: { color: '#AAA', fontSize: 16, marginBottom: 20 },
  card: { backgroundColor: '#161F38', padding: 15, borderRadius: 12, flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  foto: { width: 60, height: 60, borderRadius: 30, marginRight: 15 },
  info: { flex: 1 },
  nome: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  detalhes: { color: '#888', fontSize: 14, marginTop: 4 }
});