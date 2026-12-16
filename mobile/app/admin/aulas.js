import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { MOCK_AULAS } from '../../src/utils/mocksData';
import { aulaService } from '../../src/services/aulaService';

export default function AulasAdmin() {
  const router = useRouter();
  const [aulas, setAulas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregar() {
      try {
        const response = await aulaService.listarAulas();
        setAulas(response);
      } catch (error) {
        setAulas(MOCK_AULAS);
        console.error('Erro ao buscar aulas:', error);
      } finally {
        setLoading(false);
      }
    }
    carregar();
  }, []);

  function handleExcluirAula(id) {
    Alert.alert('Excluir Aula', 'Todas as presenças desta aula serão apagadas.', [
      { text: 'Cancelar', style: 'cancel' },
      { 
        text: 'Excluir', style: 'destructive',
        onPress: async () => {
          try {
            await aulaService.deletarAula(id);
            setAulas(aulas.filter(a => a.id !== id)); 
            Alert.alert('Sucesso', 'Aula excluída.');
          } catch (error) {
            Alert.alert('Erro', 'Não foi possível excluir.');
          }
        }
      }
    ]);
  }

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#00E676" /></View>;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titulo}>AULAS E TREINOS</Text>
      </View>

      <FlatList
        data={aulas}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <TouchableOpacity 
              style={styles.info}
              onPress={() => router.push(`/admin/aula/${item.id}`)}
            >
              <Text style={styles.nome}>{item.titulo}</Text>
              <Text style={styles.detalhes}>
                {new Date(item.data).toLocaleDateString('pt-BR')} • {item.horario_inicio} • {item.tipo_faixa}
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity onPress={() => handleExcluirAula(item.id)} style={styles.botaoLixeira}>
              <Ionicons name="trash" size={20} color="#FF4D4F" />
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Nenhuma aula cadastrada.</Text>}
      />

      <TouchableOpacity style={styles.botaoFlutuante} onPress={() => router.push('/admin/aula/nova')}>
        <Ionicons name="add" size={30} color="#0B0E14" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0E14', padding: 20 },
  center: { flex: 1, backgroundColor: '#0B0E14', justifyContent: 'center', alignItems: 'center' },
  header: { marginTop: 20, marginBottom: 20 },
  titulo: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
  card: { backgroundColor: '#151A22', padding: 15, borderRadius: 12, marginBottom: 12, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#1F2937' },
  info: { flex: 1 },
  nome: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  detalhes: { color: '#8F9BB3', fontSize: 14, marginTop: 4 },
  botaoLixeira: { padding: 10 },
  empty: { color: '#8F9BB3', textAlign: 'center', marginTop: 20 },
  botaoFlutuante: { position: 'absolute', bottom: 20, right: 20, backgroundColor: '#00E676', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', elevation: 5 }
});