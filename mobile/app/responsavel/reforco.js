import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

export default function Reforco() {
  const relatorios = [
    { id: '1', data: '20/11/2026', materia: 'Matemática', texto: 'Evoluiu muito na tabuada e na resolução de problemas.' },
    { id: '2', data: '13/11/2026', materia: 'Leitura', texto: 'Ainda tem dificuldade com palavras longas, mas está se esforçando.' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>REFORÇO ESCOLAR</Text>
      
      <FlatList
        data={relatorios}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.headerCard}>
              <Text style={styles.materia}>{item.materia}</Text>
              <Text style={styles.data}>{item.data}</Text>
            </View>
            <Text style={styles.textoRelatorio}>{item.texto}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A1128', padding: 20 },
  titulo: { color: '#FFF', fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginVertical: 20 },
  card: { backgroundColor: '#161F38', padding: 20, borderRadius: 12, marginBottom: 15, borderLeftWidth: 4, borderLeftColor: '#FFD700' },
  headerCard: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  materia: { color: '#FFD700', fontSize: 18, fontWeight: 'bold' },
  data: { color: '#888', fontSize: 14 },
  textoRelatorio: { color: '#FFF', fontSize: 16, lineHeight: 24 }
});