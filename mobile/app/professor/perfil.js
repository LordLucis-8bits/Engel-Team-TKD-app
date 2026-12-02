import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { MOCK_PROFESSOR } from '../../src/utils/mockData';

export default function PerfilProfessor() {
  const [professor, setProfessor] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function carregarPerfil() {
      try {
        const response = await api.get('/auth/login');
        setProfessor(response.data);
      } catch (error) {
        console.error(error);
        setProfessor(MOCK_PROFESSOR);
      } finally {
        setLoading(false);
      }
    }
    carregarPerfil();
  }, []);

  async function handleLogout() {
    Alert.alert(
      'Sair',
      'Deseja realmente sair da conta?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Sair', 
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.clear();
            router.replace('/');
          }
        }
      ]
    );
  }

  if (loading || !professor) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#FFD700" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={50} color="#FFD700" />
        </View>
        <Text style={styles.nome}>{professor.nome}</Text>
        <Text style={styles.role}>{professor.role}</Text>
      </View>

      <View style={styles.cardInfo}>
        <View style={styles.linhaInfo}>
          <Ionicons name="mail" size={20} color="#AAA" />
          <Text style={styles.textoInfo}>{professor.email}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.botaoSair} onPress={handleLogout}>
        <Ionicons name="log-out" size={20} color="#FFF" />
        <Text style={styles.textoBotaoSair}>SAIR DA CONTA</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A1128', padding: 20 },
  header: { alignItems: 'center', marginTop: 40, marginBottom: 30 },
  avatar: { 
    width: 100, height: 100, borderRadius: 50, backgroundColor: '#161F38', 
    justifyContent: 'center', alignItems: 'center', marginBottom: 15,
    borderWidth: 2, borderColor: '#FFD700'
  },
  nome: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
  role: { color: '#FFD700', fontSize: 16, marginTop: 5 },
  cardInfo: { 
    backgroundColor: '#161F38', padding: 20, borderRadius: 12, 
    borderWidth: 1, borderColor: '#2A3A5C', marginBottom: 30
  },
  linhaInfo: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  textoInfo: { color: '#FFF', fontSize: 16 },
  botaoSair: { 
    backgroundColor: '#E63946', padding: 16, borderRadius: 8, 
    flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 10 
  },
  textoBotaoSair: { color: '#FFF', fontSize: 16, fontWeight: 'bold' }
});