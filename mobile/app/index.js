import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, KeyboardAvoidingView, Platform, Alert, ActivityIndicator } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api } from '../src/services/api'; 

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);
  const [jaCadastrado, setJaCadastrado] = useState(false);
  const router = useRouter();
  
  useEffect(() => {
    async function verificarLogin() {
      const token = await AsyncStorage.getItem('@auth:token');
      if (token) {
        setJaCadastrado(true); 
      }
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
      const response = await api.post('/auth/login', { email, senha });
      
      const { token, role, id } = response.data;

      await AsyncStorage.setItem('@auth:token', token);
      await AsyncStorage.setItem('@auth:role', role);
      await AsyncStorage.setItem('@auth:id', id);

      if (role === 'admin') {
        router.push('/admin/dashboard');
      } else if (role === 'responsavel') {
        router.push('/responsavel/meu-atleta');
      } else if (role === 'professor') {
        router.push('/professor/alunos');
      } else {
        Alert.alert('Erro', 'Perfil não reconhecido.');
      }

    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'E-mail ou senha inválidos.');
    } finally {
      setLoading(false); 
    }
  }

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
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
            placeholderTextColor="#888"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
          
          <TextInput
            style={styles.input}
            placeholder="Senha"
            placeholderTextColor="#888"
            secureTextEntry
            value={senha}
            onChangeText={setSenha}
          />

          <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={loading}>
            {loading ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <Text style={styles.buttonText}>ENTRAR</Text>
            )}
          </TouchableOpacity>

          {/* 2. O Botão de PRIMEIRO ACESSO só aparece se não estiver logado */}
          {!jaCadastrado && (
            <TouchableOpacity style={styles.linkButton} onPress={() => router.push('/cadastro')}>
              <Text style={styles.linkText}>Primeiro Acesso (CPF do Aluno)</Text>
            </TouchableOpacity>
          )}

        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  content: { flex: 1, justifyContent: 'center', paddingHorizontal: 30 },
  logoArea: { alignItems: 'center', marginBottom: 50 },
  logoImage: { width: 250, height: 150 },
  form: { width: '100%' },
  input: { backgroundColor: '#161F38', color: '#FFF', borderRadius: 8, padding: 16, marginBottom: 16, fontSize: 16, borderWidth: 1, borderColor: '#2A3A5C',},
  button: { backgroundColor: '#E63946', borderRadius: 8, padding: 16, alignItems: 'center', marginTop: 10, },
  buttonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold', letterSpacing: 1 },
});