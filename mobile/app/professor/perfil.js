import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { adminService } from '../../src/services/adminService'; 

const CORES = {
  fundo: '#0B0E14',
  card: '#151A22',
  borda: '#1F2937',
  verde: '#00E676',
  azul: '#00B0FF',
  texto: '#FFFFFF',
  subtexto: '#8F9BB3',
  erro: '#FF4D4F'
};

export default function PerfilProfessor() {
  const [professor, setProfessor] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function carregarPerfil() {
      try {
        const response = await adminService.carregarPerfil();
        setProfessor(response);
      } catch (error) {
        console.error('Erro ao buscar perfil:', error);
        Alert.alert('Erro', 'Não foi possível carregar o perfil.');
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
        <ActivityIndicator size="large" color={CORES.verde} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={50} color={CORES.azul} />
        </View>
        <Text style={styles.nome}>{professor.nome}</Text>
        <Text style={styles.role}>{professor.role}</Text>
      </View>

      <View style={styles.cardInfo}>
        <View style={styles.linhaInfo}>
          <Ionicons name="mail" size={20} color={CORES.subtexto} />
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
  container: { flex: 1, backgroundColor: CORES.fundo, padding: 20 },
  header: { alignItems: 'center', marginTop: 40, marginBottom: 30 },
  avatar: { 
    width: 100, height: 100, borderRadius: 50, backgroundColor: CORES.card, 
    justifyContent: 'center', alignItems: 'center', marginBottom: 15,
    borderWidth: 2, borderColor: CORES.azul
  },
  nome: { color: CORES.texto, fontSize: 24, fontWeight: 'bold' },
  role: { color: CORES.azul, fontSize: 16, marginTop: 5 },
  cardInfo: { 
    backgroundColor: CORES.card, padding: 20, borderRadius: 12, 
    borderWidth: 1, borderColor: CORES.borda, marginBottom: 30
  },
  linhaInfo: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  textoInfo: { color: CORES.texto, fontSize: 16 },
  botaoSair: { 
    backgroundColor: CORES.erro, padding: 16, borderRadius: 8, 
    flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 10 
  },
  textoBotaoSair: { color: '#FFF', fontSize: 16, fontWeight: 'bold' }
});