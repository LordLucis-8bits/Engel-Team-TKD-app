import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, KeyboardAvoidingView, Platform, Alert, ActivityIndicator } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authService } from '../src/services/authService';

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);
  const [jaCadastrado, setJaCadastrado] = useState(false);
  const router = useRouter();

  useEffect(() => {
    async function verificarLogin() {
      const token = await AsyncStorage.getItem('@auth:token');
      if (token) setJaCadastrado(true);
    }
    verificarLogin();
  }, []);

  async function handleLogin() {
    if (!email || !senha) {
      Alert.alert('Atenção', 'Preencha o e-mail e a senha.');
      return;
    }
    
    setLoading(true);
    try {
      const dados = await authService.login(email, senha);
      const { token, usuario } = dados;
  
      await AsyncStorage.setItem('@auth:token', token);    
      await AsyncStorage.setItem('@auth:role', usuario.role);    
      await AsyncStorage.setItem('@auth:id', String(usuario.id));    
      await AsyncStorage.setItem('@auth:nome', usuario.nome);

      if (dados.aluno_id) {
        await AsyncStorage.setItem('@auth:aluno_id', String(dados.aluno_id));
      }

      if (usuario.role === 'admin') {
        router.push('/admin/dashboard');
      } else if (usuario.role === 'responsavel') {
        router.push('/responsavel/meu-atleta');
      } else if (usuario.role === 'professor') {
        router.push('/professor/alunos');
      } else {
        Alert.alert('Erro', 'Perfil não reconhecido.');
      }

    } catch (error) {
      console.error('Erro no login:', error.response?.data || error.message);
      Alert.alert('Erro', error.response?.data?.error || 'Não foi possível fazer login.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <StatusBar style="light" />
      
      <View style={styles.content}>
        <View style={styles.logoArea}>
          <Image 
            source={require('../src/assets/logo.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
        </View>

        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="E-mail"
            placeholderTextColor="#94A3B8"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
          
          <TextInput
            style={styles.input}
            placeholder="Senha"
            placeholderTextColor="#94A3B8"
            secureTextEntry
            value={senha}
            onChangeText={setSenha}
          />

          <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={loading}>
            {loading ? <ActivityIndicator color="#0B0E14" /> : <Text style={styles.buttonText}>ENTRAR</Text>}
          </TouchableOpacity>

          {!jaCadastrado && (
            <TouchableOpacity style={styles.linkButton} onPress={() => router.push('/cadastro')}>
              <Text style={styles.linkText}>Primeiro Acesso (Código do Convite)</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  content: { flex: 1, justifyContent: 'center', paddingHorizontal: 28 },
  logoArea: { alignItems: 'center', marginBottom: 40 },
  logoImage: { width: 300, height: 200 },
  form: { width: '100%' },
  input: { backgroundColor: '#151A22', color: '#FFF', borderRadius: 10, padding: 16, marginBottom: 16, fontSize: 16, borderWidth: 1, borderColor: '#334155' },
  button: { backgroundColor: '#00E676', borderRadius: 10, padding: 16, alignItems: 'center', marginTop: 6 },
  buttonText: { color: '#0B0E14', fontSize: 16, fontWeight: 'bold', letterSpacing: 1 },
  linkButton: { marginTop: 20, alignItems: 'center', paddingVertical: 10 },
  linkText: { color: '#00B0FF', fontSize: 14, fontWeight: 'bold' },
});