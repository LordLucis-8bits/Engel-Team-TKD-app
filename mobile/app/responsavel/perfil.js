import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, ActivityIndicator, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { adminService } from '../../src/services/adminService';
import { responsavelService } from '../../src/services/responsavelService';

export default function PerfilResponsavel() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senhaAtual, setSenhaAtual] = useState('');
  const [novaSenha, setNovaSenha] = useState('');
  const [loading, setLoading] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const router = useRouter();

  useEffect(() => {
    async function carregar() {
      try {
        const response = await adminService.carregarPerfil();
        setNome(response.data.nome || '');
        setEmail(response.data.email || '');
      } catch (error) {
        Alert.alert('Erro', 'Não foi possível carregar os dados.');
      } finally {
        setLoading(false);
      }
    }
    carregar();
  }, []);

  async function handleSalvarDados() {
    if (!nome || !email) {
      Alert.alert('Atenção', 'Preencha nome e e-mail.');
      return;
    }

    setSalvando(true);
    try {
      await responsavelService.atualizarResponsavel(nome, email);
      Alert.alert('Sucesso', 'Dados atualizados!');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível atualizar.');
    } finally {
      setSalvando(false);
    }
  }

  async function handleAlterarSenha() {
    if (!senhaAtual || !novaSenha) {
      Alert.alert('Atenção', 'Preencha a senha atual e a nova senha.');
      return;
    }

    if (novaSenha.length < 6) {
      Alert.alert('Atenção', 'A nova senha deve ter pelo menos 6 caracteres.');
      return;
    }

    setSalvando(true);
    try {
      await responsavelService.alterarSenha(senhaAtual, novaSenha);
      Alert.alert('Sucesso', 'Senha alterada!');
      setSenhaAtual('');
      setNovaSenha('');
    } catch (error) {
      Alert.alert('Erro', error.response?.data?.error || 'Não foi possível alterar a senha.');
    } finally {
      setSalvando(false);
    }
  }

  async function handleLogout() {
    Alert.alert('Sair', 'Deseja realmente sair?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Sair', style: 'destructive', onPress: async () => { await AsyncStorage.clear(); router.replace('/'); } }
    ]);
  }

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#00E676" /></View>;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>MEU PERFIL</Text>

      <View style={styles.card}>
        <Text style={styles.subtitulo}>Dados Pessoais</Text>
        
        <Text style={styles.label}>Nome</Text>
        <TextInput style={styles.input} value={nome} onChangeText={setNome} />

        <Text style={styles.label}>E-mail</Text>
        <TextInput style={styles.input} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />

        <TouchableOpacity style={styles.botaoSalvar} onPress={handleSalvarDados} disabled={salvando}>
          {salvando ? <ActivityIndicator color="#0B0E14" /> : <Text style={styles.textoBotao}>SALVAR DADOS</Text>}
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.subtitulo}>Alterar Senha</Text>

        <Text style={styles.label}>Senha Atual</Text>
        <TextInput style={styles.input} value={senhaAtual} onChangeText={setSenhaAtual} secureTextEntry />

        <Text style={styles.label}>Nova Senha</Text>
        <TextInput style={styles.input} value={novaSenha} onChangeText={setNovaSenha} secureTextEntry />

        <TouchableOpacity style={styles.botaoSalvar} onPress={handleAlterarSenha} disabled={salvando}>
          {salvando ? <ActivityIndicator color="#0B0E14" /> : <Text style={styles.textoBotao}>ALTERAR SENHA</Text>}
        </TouchableOpacity>
      </View>
      
      <TouchableOpacity style={styles.botaoSair} onPress={handleLogout}>
        <Ionicons name="log-out" size={20} color="#FFF" />
        <Text style={styles.textoBotaoSair}>SAIR DA CONTA</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0E14', padding: 20 },
  center: { flex: 1, backgroundColor: '#0B0E14', justifyContent: 'center', alignItems: 'center' },
  titulo: { color: '#FFF', fontSize: 24, fontWeight: 'bold', marginTop: 20, marginBottom: 20 },
  subtitulo: { color: '#00B0FF', fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  card: { backgroundColor: '#151A22', padding: 20, borderRadius: 16, borderWidth: 1, borderColor: '#1F2937', marginBottom: 20 },
  label: { color: '#8F9BB3', fontSize: 14, marginBottom: 8 },
  input: { backgroundColor: '#0B0E14', color: '#FFF', borderRadius: 8, padding: 15, marginBottom: 20, borderWidth: 1, borderColor: '#1F2937' },
  botaoSalvar: { backgroundColor: '#00E676', padding: 16, borderRadius: 8, alignItems: 'center' },
  textoBotao: { color: '#0B0E14', fontWeight: 'bold', fontSize: 16 },
  botaoSair: { backgroundColor: '#FF4D4F', padding: 16, borderRadius: 8, alignItems: 'center', marginTop: 10, flexDirection: 'row', justifyContent: 'center', gap: 8 },
  textoBotaoSair: { color: '#FFF', fontWeight: 'bold', fontSize: 16 }
});