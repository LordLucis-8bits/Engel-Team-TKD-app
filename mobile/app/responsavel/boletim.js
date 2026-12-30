import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, ActivityIndicator, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { boletimService } from '../../src/services/boletimService';
import { BotaoFoto } from '../../src/components/BotaoFoto';
import { escolherFoto } from '../../src/utils/fotoUtils';

export default function EnviarBoletim() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [foto, setFoto] = useState(null);
  const [periodo, setPeriodo] = useState('1º Semestre');
  const [media, setMedia] = useState('');
  const [faltas, setFaltas] = useState('');

  async function handleEscolherFoto() {
    const novaFoto = await escolherFoto();
    if (novaFoto) setFoto(novaFoto);
  }

  async function handleSalvar() {
    if (!media || !faltas) {
      Alert.alert('Atenção', 'Preencha a média e as faltas.');
      return;
    }

    setLoading(true);
    try {
      const alunoId = await AsyncStorage.getItem('@auth:aluno_id');
      const formData = new FormData();
      formData.append('aluno_id', alunoId);
      formData.append('periodo', periodo);
      formData.append('media_geral', media);
      formData.append('faltas_escolares', faltas);

      if (foto) {
        formData.append('foto_boletim', {
          uri: foto.uri,
          name: 'boletim.jpg',
          type: 'image/jpeg',
        });
      }

      await boletimService.cadastrarBoletim(formData);
      Alert.alert('Sucesso', 'Boletim enviado com sucesso!');
      router.back();

    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível enviar o boletim.');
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
        <Text style={styles.titulo}>ENVIAR BOLETIM</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Período</Text>
        <TextInput 
          style={styles.input} 
          value={periodo} 
          onChangeText={setPeriodo} 
          placeholder="Ex: coloque a nota de um Semestre por vez" 
          placeholderTextColor="#8F9BB3" 
        />

        <Text style={styles.label}>Média Geral</Text>
        <TextInput 
          style={styles.input} 
          value={media} 
          onChangeText={setMedia} 
          placeholder="Ex: 8.5" 
          keyboardType="numeric"
          placeholderTextColor="#8F9BB3" 
        />

        <Text style={styles.label}>Faltas Escolares</Text>
        <TextInput 
          style={styles.input} 
          value={faltas} 
          onChangeText={setFaltas} 
          placeholder="Ex: 2" 
          keyboardType="numeric"
          placeholderTextColor="#8F9BB3" 
        />

        <BotaoFoto 
          fotoAtual={foto} 
          onEscolherFoto={handleEscolherFoto} 
        />

        <TouchableOpacity style={styles.botaoSalvar} onPress={handleSalvar} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#0B0E14" />
          ) : (
            <Text style={styles.textoBotao}>ENVIAR BOLETIM</Text>
          )}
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
  botaoSalvar: { backgroundColor: '#00E676', padding: 16, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  textoBotao: { color: '#0B0E14', fontSize: 16, fontWeight: 'bold' }
});