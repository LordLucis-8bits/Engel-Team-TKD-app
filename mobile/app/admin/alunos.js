import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, ActivityIndicator, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { adminService } from '../../src/services/adminService';
import { MOCK_ALUNOS } from '../../src/utils/mockData';

export default function AlunosAdmin() {
  const [alunos, setAlunos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busca, setBusca] = useState('');
  const router = useRouter();

  useEffect(() => {
    async function carregarAlunos() {
      try {
        const dados = await adminService.listarAlunos();
        setAlunos(dados);
      } catch (error) {
        console.error('Erro ao buscar alunos, usando mock:', error);
        setAlunos(MOCK_ALUNOS); 
      } finally {
        setLoading(false);
      }
    }
    carregarAlunos();
  }, []);

  const alunosFiltrados = alunos.filter(a => 
    a.nome.toLowerCase().includes(busca.toLowerCase())
  );

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#00E676" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titulo}>GESTÃO DE ALUNOS</Text>
        <Text style={styles.subtitulo}>Total: {alunos.length} atletas</Text>
      </View>

      <TextInput
        style={styles.inputBusca}
        placeholder="Buscar aluno pelo nome..."
        placeholderTextColor="#8F9BB3"
        value={busca}
        onChangeText={setBusca}
      />

      <FlatList
        data={alunosFiltrados}
        keyExtractor={item => String(item.id)}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card}
            onPress={() => router.push(`/admin/alunos/${item.id}`)}
          >
            <Image 
              source={{ uri: item.fotoUrl || 'https://via.placeholder.com/150' }} 
              style={styles.foto} 
            />
            
            <View style={styles.info}>
              <Text style={styles.nome}>{item.nome}</Text>
              <Text style={styles.detalhes}>Faixa {item.faixa} • Tipo de Faixa {item.tipoFaixa} • Categoria {item.categoria}</Text>
              <Text style={styles.detalhes}>Faixa {item.altura} • Data de Nascimento{item.dataNascimento} • Sexo {item.sexo}</Text>
              {item.bolsa_atleta && (<Text style={styles.bolsa}>Bolsa Atleta</Text>)}
            </View>
            
            <Text style={{ color: '#00B0FF', fontSize: 20 }}>›</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={{ color: '#8F9BB3', textAlign: 'center', marginTop: 20 }}>
            Nenhum aluno encontrado.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0E14', padding: 20 },
  header: { marginTop: 20, marginBottom: 15 },
  titulo: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
  subtitulo: { color: '#8F9BB3', fontSize: 16, marginTop: 5 },
  inputBusca: { backgroundColor: '#151A22', color: '#FFF', borderRadius: 8, padding: 12, marginBottom: 20, borderWidth: 1, borderColor: '#1F2937' },
  card: { backgroundColor: '#151A22', padding: 15, borderRadius: 12, marginBottom: 12, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#1F2937' },
  foto: { width: 60, height: 60, borderRadius: 30, marginRight: 15, borderWidth: 1, borderColor: '#1F2937' },
  info: { flex: 1 },
  nome: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  detalhes: { color: '#8F9BB3', fontSize: 14, marginTop: 4 },
  bolsa: { color: '#00E676', fontSize: 12, fontWeight: 'bold', marginTop: 4 }
});