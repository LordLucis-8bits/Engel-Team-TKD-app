import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { responsavelService } from '../../../src/services/responsavelService'; 

export default function DetalhesResponsavel() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [responsavel, setResponsavel] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregar() {
      try {
        const response = await responsavelService.buscarPorId(id);
        setResponsavel(response.data);
      } catch (error) {
        Alert.alert('Erro', 'Não foi possível carregar os dados.');
      } finally {
        setLoading(false);
      }
    }
    carregar();
  }, [id]);

  function handleDeletar() {
    Alert.alert(
      'Excluir Conta',
      'Tem certeza que deseja excluir este responsável? Se ele tiver alunos vinculados, a exclusão será bloqueada.',
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Excluir', style: 'destructive',
          onPress: async () => {
            try {
              await responsavelService.deletarConta(id);
              Alert.alert('Sucesso', 'Conta excluída.');
              router.replace('/admin/responsaveis');
            } catch (error) {
              Alert.alert('Erro', error.response?.data?.error || 'Não foi possível excluir.');
            }
          }
        }
      ]
    );
  }

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#00B0FF" /></View>;
  if (!responsavel) return <View style={styles.center}><Text style={{color:'#FFF'}}>Não encontrado.</Text></View>;

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={60} color="#00B0FF" />
        </View>
        
        <Text style={styles.nome}>{responsavel.nome}</Text>
        <Text style={styles.email}>{responsavel.email}</Text>
        
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{responsavel.role.toUpperCase()}</Text>
        </View>

        <View style={styles.acoes}>
          <TouchableOpacity 
            style={[styles.botao, { borderColor: '#00E676' }]} 
            onPress={() => router.push(`/admin/responsavel/editar/${id}`)}
          >
            <Ionicons name="pencil" size={20} color="#00E676" />
            <Text style={[styles.textoAcao, { color: '#00E676' }]}>Editar</Text>
          </TouchableOpacity>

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
  card: { backgroundColor: '#151A22', padding: 30, borderRadius: 16, alignItems: 'center', borderWidth: 1, borderColor: '#1F2937' },
  avatar: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#0B0E14', justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  nome: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
  email: { color: '#8F9BB3', fontSize: 16, marginTop: 5 },
  badge: { backgroundColor: '#0B0E14', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, marginTop: 15, borderWidth: 1, borderColor: '#00B0FF' },
  badgeText: { color: '#00B0FF', fontSize: 12, fontWeight: 'bold' },
  acoes: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 30, gap: 15, width: '100%' },
  botao: { flex: 1, flexDirection: 'row', backgroundColor: '#0B0E14', padding: 15, borderRadius: 8, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  textoAcao: { fontWeight: 'bold', marginLeft: 8 }
});