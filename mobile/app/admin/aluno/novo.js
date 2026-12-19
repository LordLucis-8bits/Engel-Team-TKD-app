import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, ActivityIndicator, Alert, Switch } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { alunoService } from '../../../src/services/alunoService';

export default function NovoAluno() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  
  const [nome, setNome] = useState('');
  const [faixa, setFaixa] = useState('');
  const [tipoFaixa, setTipoFaixa] = useState('');
  const [sexo, setSexo] = useState('');
  const [bolsa, setBolsa] = useState(false);

  async function handleSalvar() {
    if (!nome || !faixa) {
      Alert.alert('Atenção', 'Nome e faixa são obrigatórios.');
      return;
    }

    setLoading(true);
    try {
      await alunoService.cadastrarAluno({ 
        nome, sexo, faixa, tipoFaixa, bolsa_atleta: bolsa 
      });
      Alert.alert('Sucesso', 'Aluno cadastrado!');
      router.back();
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível cadastrar o aluno.');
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
        <Text style={styles.titulo}>NOVO ALUNO</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Nome Completo</Text>
        <TextInput style={styles.input} value={nome} onChangeText={setNome} placeholder="Ex: João Pedro" placeholderTextColor="#8F9BB3" />

        <Text style={styles.label}>Sexo</Text>
        <TextInput style={styles.input} value={sexo} onChangeText={setSexo} placeholder="Sexo do Aluno" placeholderTextColor="#8F9BB3" />

        <Text style={styles.label}>Faixa</Text>
        <TextInput style={styles.input} value={faixa} onChangeText={setFaixa} placeholder="Ex: Azul" placeholderTextColor="#8F9BB3" />

        <Text style={styles.label}>Tipo de Faixa</Text>
        <TextInput style={styles.input} value={tipoFaixa} onChangeText={setTipoFaixa} placeholder="Ex: Colorida ou Preta  " placeholderTextColor="#8F9BB3" />

        <View style={styles.switchContainer}>
          <Text style={styles.label}>Bolsa Atleta</Text>
          <Switch 
            value={bolsa} 
            onValueChange={setBolsa} 
            trackColor={{ false: '#1F2937', true: '#00E676' }}
            thumbColor="#FFF"
          />
        </View>

        <TouchableOpacity style={styles.botaoSalvar} onPress={handleSalvar} disabled={loading}>
          {loading ? <ActivityIndicator color="#0B0E14" /> : <Text style={styles.textoBotao}>CADASTRAR ALUNO</Text>}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0E14', padding: 20 },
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