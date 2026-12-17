import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, Alert, ActivityIndicator, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authService } from '../src/services/authService';

export default function Cadastro() {
  const [codigo, setCodigo] = useState('');
  const [nomePai, setNomePai] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleCadastro() {
    if (!codigo || !nomePai || !email || !senha) {
      Alert.alert('Atenção', 'Preencha todos os campos.');
      return;
    }
    if (senha.length < 6) {
      Alert.alert('Atenção', 'A senha deve ter pelo menos 6 caracteres.');
      return;
    }

    setLoading(true);
    try {
      const dados = await authService.cadastrarResponsavel({
        codigo: codigo.toUpperCase(),
        nome_pai: nomePai,
        email_pai: email,
        senha_pai: senha
      });

      await AsyncStorage.setItem('@auth:token', dados.token);
      await AsyncStorage.setItem('@auth:role', dados.role);
      await AsyncStorage.setItem('@auth:aluno_id', String(dados.aluno_id));

      Alert.alert('Sucesso', 'Cadastro realizado! Bem-vindo(a).');
      router.replace('/responsavel/meu-atleta');
    } catch (error) {
      const mensagem = error.response?.data?.error || 'Erro ao realizar cadastro. Verifique o código do convite.';
      Alert.alert('Erro', mensagem);
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <StatusBar style="light" />
      
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Ionicons name="person-add" size={72} color="#00E676" />
          <Text style={styles.title}>Primeiro Acesso</Text>
          <Text style={styles.subtitle}>Insira o código de convite que a ENGEL TEAM enviou para você.</Text>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.label}>Código do Convite</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: A4F9-2B8C"
            placeholderTextColor="#94A3B8"
            autoCapitalize="characters"
            value={codigo}
            onChangeText={setCodigo}
          />

          <Text style={styles.label}>Seu Nome Completo</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite seu nome completo"
            placeholderTextColor="#94A3B8"
            autoCapitalize="words"
            value={nomePai}
            onChangeText={setNomePai}
          />
          
          <Text style={styles.label}>Seu E-mail</Text>
          <TextInput
            style={styles.input}
            placeholder="seuemail@exemplo.com"
            placeholderTextColor="#94A3B8"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
          
          <Text style={styles.label}>Crie uma Senha</Text>
          <TextInput
            style={styles.input}
            placeholder="Mínimo 6 caracteres"
            placeholderTextColor="#94A3B8"
            secureTextEntry
            value={senha}
            onChangeText={setSenha}
          />

          <TouchableOpacity style={styles.button} onPress={handleCadastro} disabled={loading}>
            {loading ? (
              <ActivityIndicator color="#0B0E14" />
            ) : (
              <Text style={styles.buttonText}>CADASTRAR E ENTRAR</Text>
            )}
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.linkButton} onPress={() => router.back()}>
          <Text style={styles.linkText}>Já tenho conta. Fazer Login.</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0E14' },
  content: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: 24, paddingVertical: 36 },
  header: { alignItems: 'center', marginBottom: 28 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#FFF', marginTop: 12 },
  subtitle: { fontSize: 15, color: '#8F9BB3', textAlign: 'center', marginTop: 8, lineHeight: 22 },
  formCard: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 22, marginBottom: 18, },
  label: { color: '#334155', fontSize: 14, fontWeight: '600', marginBottom: 6, marginTop: 12 },
  input: { backgroundColor: '#F8FAFC',    color: '#0F172A', borderRadius: 10, padding: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    marginBottom: 8,
  },
  button: { backgroundColor: '#00E676', borderRadius: 10, padding: 16, alignItems: 'center', marginTop: 22, },
  buttonText: { color: '#0B0E14', fontSize: 16, fontWeight: 'bold', letterSpacing: 1 },
  linkButton: { marginTop: 8, alignItems: 'center', paddingVertical: 12 },
  linkText: { color: '#00B0FF', fontSize: 14, fontWeight: 'bold' },
});