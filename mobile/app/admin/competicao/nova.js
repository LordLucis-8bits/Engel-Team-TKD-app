import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, ActivityIndicator, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { competicaoService } from '../../../src/services/competicaoService';
import { alunoService } from '../../../src/services/alunoService';

export default function NovaCompeticao() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [alunos, setAlunos] = useState([]);
  const [alunoId, setAlunoId] = useState('');
  const [categoria, setCategoria] = useState('');
  const [campeonato, setCampeonato] = useState('');
  const [colocacao, setColocacao] = useState('');
  const [pontos, setPontos] = useState('');

  useEffect(() => {
    async function carregarAlunos() {
      try {
        const response = await alunoService.listarAlunos();
        setAlunos(response);
      } catch (error) {
        console.error(error);
      }
    }
    carregarAlunos();
  }, []);

  async function handleSalvar() {
    if (!alunoId || !categoria  || !campeonato || !colocacao || !pontos) {
      Alert.alert('Atenção', 'Preencha todos os campos.');
      return;
    }

    setLoading(true);
    try {
      await competicaoService.cadastrarCompeticao ({ 
        aluno_id: Number(alunoId),
        nome_campeonato: campeonato,
        categoria: categoria,
        data_competicao: new Date().toISOString().split('T')[0], 
        colocacao: Number(colocacao),
        pontos: Number(pontos)
      });

      Alert.alert('Sucesso', 'Competição lançada!');
      router.back();
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível lançar.');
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
        <Text style={styles.titulo}>NOVA COMPETIÇÃO</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Aluno</Text>
          {alunos.map(a => (
            <TouchableOpacity
              key={a.id}
              style={[styles.opcaoAluno, alunoId === String(a.id) && styles.opcaoSelecionada]}
              onPress={() => setAlunoId(String(a.id))}
              >

              <Text style={styles.textoOpcao}>{a.nome}</Text>
            </TouchableOpacity>
          ))}

        <Text style={styles.label}>Categoria</Text>
        <TextInput style={styles.input} value={categoria} onChangeText={setCategoria} placeholder="Ex: Copa Estadual" placeholderTextColor="#8F9BB3" />
        <Text style={styles.label}>Nome do Campeonato</Text>
        <TextInput style={styles.input} value={campeonato} onChangeText={setCampeonato} placeholder="Ex: Copa Estadual" placeholderTextColor="#8F9BB3" />
        <Text style={styles.label}>Colocação (1, 2, 3)</Text>
        <TextInput style={styles.input} value={colocacao} onChangeText={setColocacao} placeholder="Ex: 1" placeholderTextColor="#8F9BB3" keyboardType="numeric" />
        <Text style={styles.label}>Pontos</Text>
        <TextInput style={styles.input} value={pontos} onChangeText={setPontos} placeholder="Ex: 100" placeholderTextColor="#8F9BB3" keyboardType="numeric" />

        <TouchableOpacity style={styles.botaoSalvar} onPress={handleSalvar} disabled={loading}>
          {loading ? <ActivityIndicator color="#0B0E14" /> : <Text style={styles.textoBotao}>LANÇAR RESULTADO</Text>}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0E14', padding: 20 },
  header: { flexDirection: 'row', alignItems: 'center', marginTop: 20, marginBottom: 30 },
  botaoVoltar: { marginRight: 15 },
  opcaoAluno: { backgroundColor: '#0B0E14', padding: 12, borderRadius: 8, marginBottom: 8, borderWidth: 1, borderColor: '#1F2937' },
  opcaoSelecionada: { borderColor: '#FFD700' },
  textoOpcao: { color: '#FFF' },
  titulo: { color: '#FFF', fontSize: 22, fontWeight: 'bold' },
  card: { backgroundColor: '#151A22', padding: 20, borderRadius: 16, borderWidth: 1, borderColor: '#1F2937' },
  label: { color: '#8F9BB3', fontSize: 14, marginBottom: 8, fontWeight: '600' },
  input: { backgroundColor: '#0B0E14', color: '#FFF', borderRadius: 8, padding: 15, marginBottom: 20, borderWidth: 1, borderColor: '#1F2937', fontSize: 16 },
  botaoSalvar: { backgroundColor: '#FFD700', padding: 16, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  textoBotao: { color: '#0B0E14', fontSize: 16, fontWeight: 'bold' }
});