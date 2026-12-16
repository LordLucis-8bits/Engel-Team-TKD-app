import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { BotaoGerarConvite } from '../../../src/components/BotaoGerarConvite';
import { adminService } from '../../../src/services/adminService';

export default function DetalhesAluno() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [aluno, setAluno] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregar() {
      try {
        const dados = await adminService.buscarAlunoPorId(id);
        setAluno(dados);
      } catch (error) {
        Alert.alert('Erro', 'Não foi possível carregar o aluno.');
      } finally {
        setLoading(false);
      }
    }
    carregar();
  }, [id]);

  function handleDeletar() {
    Alert.alert(
      'Excluir Aluno',
      `Tem certeza que deseja excluir ${aluno?.nome}? Todos os dados serão apagados.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Sim, Excluir', style: 'destructive',
          onPress: async () => {
            try {
              await adminService.deletarAluno(id);
              Alert.alert('Sucesso', 'Aluno excluído com sucesso.');
              router.replace('/admin/alunos'); 
            } catch (error) {
              Alert.alert('Erro', 'Não foi possível excluir o aluno.');
            }
          }
        }
      ]
    );
  }

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#00E676" /></View>;
  if (!aluno) return <View style={styles.center}><Text style={{ color: '#FFF' }}>Aluno não encontrado.</Text></View>;

  return (
    <ScrollView style={styles.container}>
      {/* Card do Aluno */}
      <View style={styles.card}>
        <Image source={{ uri: aluno.fotoUrl }} style={styles.foto} />
        <Text style={styles.nome}>{aluno.nome}</Text>
        <Text style={styles.detalhes}>Faixa {aluno.faixa} • {aluno.categoria}</Text>
        <Text style={styles.detalhes}>Escola: {aluno.escola || 'Não informada'}</Text>
      </View>

      <View style={styles.cardConvidado}>
        <Text style={styles.tituloSecao}>Acesso do Responsável</Text>
        
        {aluno.responsavel_id ? (
          <View style={styles.statusVinculado}>
            <Ionicons name="checkmark-circle" size={24} color="#00E676" />
            <Text style={styles.textoVinculado}>Responsável já vinculado</Text>
          </View>
        ) : (
          <>
            <Text style={styles.aviso}>Este aluno ainda não possui um responsável. Gere um convite para o pai.</Text>
            <BotaoGerarConvite alunoId={id} />
          </>
        )}
      </View>

      <View style={styles.acoesContainer}>
        <TouchableOpacity 
          style={[styles.botaoAcao, { borderColor: '#00E676' }]}
          onPress={() => router.push(`/admin/aluno/editar/${id}`)}
        >
          <Ionicons name="pencil" size={24} color="#00E676" />
          <Text style={[styles.textoAcao, { color: '#00E676' }]}>Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.botaoAcao, { borderColor: '#FF4D4F' }]}
          onPress={handleDeletar}
        >
          <Ionicons name="trash" size={24} color="#FF4D4F" />
          <Text style={[styles.textoAcao, { color: '#FF4D4F' }]}>Excluir</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0E14', padding: 20 },
  center: { flex: 1, backgroundColor: '#0B0E14', justifyContent: 'center', alignItems: 'center' },
  card: { backgroundColor: '#151A22', padding: 20, borderRadius: 16, alignItems: 'center', marginTop: 20, borderWidth: 1, borderColor: '#1F2937' },
  foto: { width: 100, height: 100, borderRadius: 50, marginBottom: 15 },
  nome: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
  detalhes: { color: '#8F9BB3', fontSize: 16, marginTop: 5 },
  cardConvidado: { 
    backgroundColor: '#151A22', padding: 20, borderRadius: 16, marginTop: 20, 
    borderWidth: 1, borderColor: '#1F2937' },
  tituloSecao: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  aviso: { color: '#8F9BB3', fontSize: 14, marginBottom: 15 },
  statusVinculado: { 
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#0B0E14', 
    padding: 15, borderRadius: 8, borderWidth: 1, borderColor: '#00E676' },
  textoVinculado: { color: '#00E676', marginLeft: 10, fontSize: 16, fontWeight: 'bold' },
  acoesContainer: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 30, gap: 15 },
  botaoAcao: { flex: 1, backgroundColor: '#151A22', padding: 15, borderRadius: 12, alignItems: 'center', borderWidth: 1 },
  textoAcao: { fontWeight: 'bold', marginTop: 5, fontSize: 14 }
});