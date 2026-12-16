import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { competicaoService } from '../../../src/services/competicaoService';

export default function DetalhesCompeticao() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [competicao, setCompeticao] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregar() {
      try {
        const response = await competicaoService.listarRanking()
        setCompeticao(response.data);
      } catch (error) {
        Alert.alert('Erro', 'Não foi possível carregar.');
      } finally {
        setLoading(false);
      }
    }
    carregar();
  }, [id]);

  function handleDeletar() {
    Alert.alert('Excluir', 'Deseja apagar este resultado?', [
      { text: 'Cancelar', style: 'cancel' },
      { 
        text: 'Excluir', style: 'destructive',
        onPress: async (id) => {
          try {
            await competicaoService.deletarCompeticao(id);
            Alert.alert('Sucesso', 'Competição excluída.');
            router.replace('/admin/competicoes');
          } catch (error) {
            Alert.alert('Erro', 'Não foi possível excluir.');
          }
        }
      }
    ]);
  }

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#FFD700" /></View>;
  if (!competicao) return <View style={styles.center}><Text style={{ color: '#FFF' }}>Não encontrada.</Text></View>;

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Ionicons name="trophy" size={60} color="#FFD700" style={{ alignSelf: 'center', marginBottom: 20 }} />
        <Text style={styles.titulo}>{competicao.nome_campeonato}</Text>
        <Text style={styles.info}>Colocação: {competicao.colocacao}º Lugar</Text>
        <Text style={styles.info}>Pontos: {competicao.pontos} pts</Text>
        <Text style={styles.info}>Data: {new Date(competicao.data_competicao).toLocaleDateString('pt-BR')}</Text>

        <View style={styles.acoes}>
          <TouchableOpacity style={[styles.botao, { borderColor: '#FF4D4F' }]} onPress={handleDeletar}>
            <Ionicons name="trash" size={20} color="#FF4D4F" />
            <Text style={[styles.textoAcao, { color: '#FF4D4F' }]}>Excluir</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0E14', padding: 20, justifyContent: 'center' },
  center: { flex: 1, backgroundColor: '#0B0E14', justifyContent: 'center', alignItems: 'center' },
  card: { backgroundColor: '#151A22', padding: 30, borderRadius: 16, borderWidth: 1, borderColor: '#1F2937' },
  titulo: { color: '#FFF', fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  info: { color: '#8F9BB3', fontSize: 16, textAlign: 'center', marginBottom: 10 },
  acoes: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 30, gap: 15 },
  botao: { flex: 1, backgroundColor: '#0B0E14', padding: 15, borderRadius: 8, alignItems: 'center', borderWidth: 1 },
  textoAcao: { fontWeight: 'bold', marginTop: 5 }
});