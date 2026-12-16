import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { MOCK_RESPONSAVEIS } from '../../src/utils/mocksData';
import { responsavelService } from '../../src/services/responsavelService';

export default function ResponsaveisAdmin() {
  const router = useRouter();
  const [responsaveis, setResponsaveis] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busca, setBusca] = useState('');

  useEffect(() => {
    async function carregar() {
      try {
        const dados = await responsavelService.listarTodos();
        setResponsaveis(dados || []);
      } catch (error) {
        setResponsaveis(MOCK_RESPONSAVEIS);
        console.error('Erro ao buscar responsáveis:', error);
      } finally {
        setLoading(false);
      }
    }
    carregar();
  }, []);

  const responsaveisFiltrados = responsaveis.filter(r => 
    r.nome.toLowerCase().includes(busca.toLowerCase())
  );

  if (loading) {
    return <View style={styles.center}><ActivityIndicator size="large" color="#00B0FF" /></View>;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titulo}>RESPONSÁVEIS</Text>
        <Text style={styles.subtitulo}>Total: {responsaveis.length} contas</Text>
      </View>

      <TextInput
        style={styles.inputBusca}
        placeholder="Buscar responsável pelo nome..."
        placeholderTextColor="#8F9BB3"
        value={busca}
        onChangeText={setBusca}
      />

      <FlatList
        data={responsaveisFiltrados}
        keyExtractor={item => String(item.id)}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card}
            onPress={() => router.push(`/admin/responsavel/${item.id}`)}
          >
            <View style={styles.avatar}>
              <Ionicons name="person" size={24} color="#00B0FF" />
            </View>
            
            <View style={styles.info}>
              <Text style={styles.nome}>{item.nome}</Text>
              <Text style={styles.email}>{item.email}</Text>
            </View>
            
            <Ionicons name="chevron-forward" size={20} color="#8F9BB3" />
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>Nenhum responsável encontrado.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0E14', padding: 20 },
  center: { flex: 1, backgroundColor: '#0B0E14', justifyContent: 'center', alignItems: 'center' },
  header: { marginTop: 20, marginBottom: 15, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  titulo: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
  subtitulo: { color: '#8F9BB3', fontSize: 16 },
  inputBusca: { backgroundColor: '#151A22', color: '#FFF', borderRadius: 8, padding: 12, 
    marginBottom: 20, borderWidth: 1, borderColor: '#1F2937' },
  card: { backgroundColor: '#151A22', padding: 15, borderRadius: 12, marginBottom: 12, 
    flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#1F2937' },
  avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#0B0E14', 
    justifyContent: 'center', alignItems: 'center', marginRight: 15, borderWidth: 1, borderColor: '#1F2937' },
  info: { flex: 1 },
  nome: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  email: { color: '#8F9BB3', fontSize: 14, marginTop: 4 },
  empty: { color: '#8F9BB3', textAlign: 'center', marginTop: 20 }
});