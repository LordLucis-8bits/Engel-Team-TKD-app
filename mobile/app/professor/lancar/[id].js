import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { reforcoService } from '../../../src/services/reforcoService';

export default function LancarEvolucao() {
  const { id, nome } = useLocalSearchParams();
  const router = useRouter();
  
  const [materia, setMateria] = useState('');
  const [evolucao, setEvolucao] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSalvar() {
    if (!materia || !evolucao) {
      Alert.alert('Atenção', 'Preencha a matéria e a evolução.');
      return;
    }

    setLoading(true);
    try {
      await reforcoService.cadastrarReforco({
        aluno_id: Number(id), materia, evolucao
      });
      Alert.alert('Sucesso', 'Evolução lançada com sucesso!');
      router.back();
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível salvar.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.botaoVoltar}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.titulo}>LANÇAR EVOLUÇÃO</Text>
      </View>

      <Text style={styles.alunoNome}>Aluno: {nome}</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Matéria / Área</Text>
        <TextInput
          style={styles.input}
          value={materia}
          onChangeText={setMateria}
          placeholder="Ex: Matemática, Leitura..."
          placeholderTextColor="#8F9BB3"
        />

        <Text style={styles.label}>Como foi a evolução?</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={evolucao}
          onChangeText={setEvolucao}
          placeholder="Descreva o progresso do aluno..."
          placeholderTextColor="#8F9BB3"
          multiline
          numberOfLines={7}
        />

        <TouchableOpacity style={styles.botaoSalvar} onPress={handleSalvar} disabled={loading}>
          {loading ? <ActivityIndicator color="#0B0E14" /> : <Text style={styles.textoBotao}>SALVAR EVOLUÇÃO</Text>}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0E14', padding: 20 },
  header: { flexDirection: 'row', alignItems: 'center', marginTop: 20, marginBottom: 20 },
  botaoVoltar: { marginRight: 15 },
  titulo: { color: '#FFF', fontSize: 22, fontWeight: 'bold' },
  alunoNome: { color: '#00B0FF', fontSize: 18, fontWeight: 'bold', marginBottom: 20 },
  card: { backgroundColor: '#151A22', padding: 20, borderRadius: 16, borderWidth: 1, borderColor: '#1F2937' },
  label: { color: '#8F9BB3', fontSize: 14, marginBottom: 8, fontWeight: '600' },
  input: { backgroundColor: '#0B0E14', color: '#FFF', borderRadius: 8, padding: 15, marginBottom: 20, borderWidth: 1, borderColor: '#1F2937', fontSize: 16 },
  textArea: { height: 120, textAlignVertical: 'top' },
  botaoSalvar: { backgroundColor: '#00B0FF', padding: 16, borderRadius: 8, alignItems: 'center' },
  textoBotao: { color: '#0B0E14', fontSize: 16, fontWeight: 'bold' }
});