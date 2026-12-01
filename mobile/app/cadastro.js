import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, Alert, ActivityIndicator, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Cadastro() {
  const [cpf, setCpf] = useState('');
  const [nomePai, setNomePai] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  function formatarCPF(texto) {
    let valor = texto.replace(/\D/g, ''); 
    if (valor.length > 11) valor = valor.slice(0, 11);
    
    valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
    valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
    valor = valor.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    
    setCpf(valor);
  }

  async function handleCadastro() {
    if (!cpf || !nomePai || !email || !senha) {
      Alert.alert('Atenção', 'Preencha todos os campos.');
      return;
    }

    setLoading(true);
    try {
      const dados = await authService.cadastrarResponsavel({
        cpf, nome_pai: nomePai, email_pai: email, senha_pai: senha
      });

      await AsyncStorage.setItem('@auth:token', dados.token);
      await AsyncStorage.setItem('@auth:role', dados.role);
      await AsyncStorage.setItem('@auth:aluno_id', String(dados.aluno_id));

      Alert.alert('Sucesso', 'Cadastro realizado!');
      router.push('/responsavel/meu-atleta');

    } catch (error) {
      const mensagem = error.response?.data?.error || 'Erro ao realizar cadastro.';
      Alert.alert('Erro', mensagem);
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
      
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Primeiro Acesso</Text>
          <Text style={styles.subtitle}>Digite o CPF do atleta para vincular sua conta.</Text>
        </View>

        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="CPF do Aluno"
            placeholderTextColor="#888"
            keyboardType="numeric"
            value={cpf}
            onChangeText={formatarCPF}
            maxLength={14}
          />

          <TextInput
            style={styles.input}
            placeholder="Seu Nome Completo"
            placeholderTextColor="#888"
            autoCapitalize="words"
            value={nomePai}
            onChangeText={setNomePai}
          />
          
          <TextInput
            style={styles.input}
            placeholder="Seu E-mail"
            placeholderTextColor="#888"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
          
          <TextInput
            style={styles.input}
            placeholder="Crie uma Senha"
            placeholderTextColor="#888"
            secureTextEntry
            value={senha}
            onChangeText={setSenha}
          />

          <TouchableOpacity style={styles.button} onPress={handleCadastro} disabled={loading}>
            {loading ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <Text style={styles.buttonText}>CADASTRAR E ENTRAR</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity style={styles.linkButton} onPress={() => router.back()}>
            <Text style={styles.linkText}>Já tenho conta. Fazer Login.</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A1128', 
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 30,
    paddingVertical: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFF',
  },
  subtitle: {
    fontSize: 16,
    color: '#AAA',
    textAlign: 'center',
    marginTop: 10,
  },
  form: {
    width: '100%',
  },
  input: {
    backgroundColor: '#161F38',
    color: '#FFF',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#2A3A5C',
  },
  button: {
    backgroundColor: '#E63946', 
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  linkButton: {
    marginTop: 20,
    alignItems: 'center',
  },
  linkText: {
    color: '#FFD700', // Dourado
    fontSize: 14,
    fontWeight: 'bold',
  },
});