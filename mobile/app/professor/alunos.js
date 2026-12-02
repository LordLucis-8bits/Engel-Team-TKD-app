import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { api } from '../../src/services/api';

export default function AlunosProfessor() {
  const [alunos, setAlunos] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function carregarAlunos() {
      try {
        const response = await api.get('/reforcos/alunos'); 
        setAlunos(response.data);
      } catch (error) {
        console.error(error);
        setAlunos([
          { id: 1, nome: 'Joãozinho', faixa: 'Azul' },
          { id: 2, nome: 'Maria', faixa: 'Verde' },
          { id: 3, nome: 'Pedro', faixa: 'Amarela' },
        ]);
      } finally {
        setLoading(false);
      }
    }
    carregarAlunos();
  }, []);

  if (loading) {
    return <ActivityIndicator size="large" color="#FFD700" style={{ flex: 1, backgroundColor: '#0A1128' }} />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>MEUS ALUNOS</Text>
      <FlatList
        data={alunos}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card}
            onPress={() => router.push(`/professor/lancar?alunoId=${item.id}&alunoNome=${item.nome}`)}
          >
            <View>
              <Text style={styles.nome}>{item.nome}</Text>
              <Text style={styles.faixa}>Faixa {item.faixa}</Text>
            </View>
            <Text style={styles.seta}>➔</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A1128', padding: 20 },
  titulo: { color: '#FFF', fontSize: 24, fontWeight: 'bold', marginVertical: 20, textAlign: 'center' },
  card: { 
    backgroundColor: '#161F38', padding: 20, borderRadius: 12, marginBottom: 15, 
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: '#2A3A5C' 
  },
  nome: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  faixa: { color: '#AAA', fontSize: 14 },
  seta: { color: '#FFD700', fontSize: 24, fontWeight: 'bold' }
});