import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, ActivityIndicator, Alert, Switch } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { alunoService } from '../../../../src/services/alunoService';

export default function EditarAluno() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [nome, setNome] = useState('');
  const [faixa, setFaixa] = useState('');
  const [escola, setEscola] = useState('');
  const [bolsa, setBolsa] = useState(false);

  useEffect(() => {
    async function carregar() {
      try {
        const dados = await alunoService.buscarAlunoPorId(id);
        setNome(dados.nome || '');
        setFaixa(dados.faixa || '');
        setEscola(dados.escola || '');
        setBolsa(dados.bolsa_atleta || false);
      } catch (error) {
        Alert.alert('Erro', 'Não foi possível carregar os dados.');
      } finally {
        setLoading(false);
      }
    }
    carregar();
  }, [id]);

  async function handleSalvar() {
    if (!nome || !faixa) {
      Alert.alert('Atenção', 'Nome e faixa são obrigatórios.');
      return;
    }

    setSalvando(true);
    try {
      await alunoService.atualizarAluno(id, { 
        nome, faixa, escola, bolsa_atleta: bolsa 
      });
      Alert.alert('Sucesso', 'Aluno atualizado!');
      router.back();
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível atualizar.');
    } finally {
      setSalvando(false);
    }
  }

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#00E676" /></View>;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.botaoVoltar}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.titulo}>EDITAR ALUNO</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Nome Completo</Text>
        <TextInput style={styles.input} value={nome} onChangeText={setNome} />

        <Text style={styles.label}>Faixa</Text>
        <TextInput style={styles.input} value={faixa} onChangeText={setFaixa} />

        <Text style={styles.label}>Escola</Text>
        <TextInput style={styles.input} value={escola} onChangeText={setEscola} />

        <View style={styles.switchContainer}>
          <Text style={styles.label}>Bolsa Atleta</Text>
          <Switch 
            value={bolsa} 
            onValueChange={setBolsa} 
            trackColor={{ false: '#1F2937', true: '#00E676' }}
            thumbColor="#FFF"
          />
        </View>

        <TouchableOpacity style={styles.botaoSalvar} onPress={handleSalvar} disabled={salvando}>
          {salvando ? <ActivityIndicator color="#0B0E14" /> : <Text style={styles.textoBotao}>SALVAR ALTERAÇÕES</Text>}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0E14', padding: 20 },
  center: { flex: 1, backgroundColor: '#0B0E14', justifyContent: 'center', alignItems: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', marginTop: 20, marginBottom: 30 },
  botaoVoltar: { marginRight: 15 },
  titulo: { color: '#FFF', fontSize: 22, fontWeight: 'bold' },
  card: { backgroundColor: '#151A22', padding: 20, borderRadius: 16, borderWidth: 1, borderColor: '#1F2937' },
  label: { color: '#8F9BB3', fontSize: 14, marginBottom: 8, fontWeight: '600' },
  input: { backgroundColor: '#0B0E14', color: '#FFF', borderRadius: 8, padding: 15, marginBottom: 20, borderWidth: 1, borderColor: '#1F2937', fontSize: 16 },
  switchContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30, backgroundColor: '#0B0E14', padding: 15, borderRadius: 8, borderWidth: 1, borderColor: '#1F2937' },
  botaoSalvar: { backgroundColor: '#00E676', padding: 16, borderRadius: 8, alignItems: 'center' },
  textoBotao: { color: '#0B0E14', fontSize: 16, fontWeight: 'bold' }
});