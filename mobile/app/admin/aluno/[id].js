import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, ActivityIndicator, Alert, Dimensions } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { BarChart } from 'react-native-chart-kit';
import { BotaoGerarConvite } from '../../../src/components/BotaoGerarConvite';
import { alunoService } from '../../../src/services/alunoService';
import { responsavelService } from '../../../src/services/responsavelService';
import { estatisticaService } from '../../../src/services/estatisticaService';
import { aulaService } from '../../../src/services/aulaService';
import { boletimService } from '../../../src/services/boletimService';
import { MOCK_BOLETIM, MOCK_PRESENCA, MOCK_ESTATISTICAS_ALUNO } from '../../../src/utils/mocksDatas';

const screenWidth = Dimensions.get('window').width;

export default function DetalhesAluno() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [aluno, setAluno] = useState(null);
  const [responsavel, setResponsavel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [estatistica, setEstatistica] = useState(null);
  const [presenca, setPresenca] = useState(null);
  const [boletins, setBoletins] = useState([]);

  useEffect(() => {
    async function carregar() {
      try {
        const dados = await alunoService.buscarAlunoPorId(id);
        setAluno(dados);

        if (dados.responsavel_id) {
          const resp = await responsavelService.buscarPorId(dados.responsavel_id);
          setResponsavel(resp);
        }

        try {
          const est = await estatisticaService.desempenhoAluno(id);
          setEstatistica(est || MOCK_ESTATISTICAS_ALUNO);
        } catch {
          setEstatistica(MOCK_ESTATISTICAS_ALUNO);
        }

        try {
          const pres = await aulaService.buscarPresenca(id);
          setPresenca(pres || MOCK_PRESENCA);
        } catch {
          setPresenca(MOCK_PRESENCA);
        }

        try {
          const bol = await boletimService.buscarBoletins(id);
          setBoletins(bol && bol.length > 0 ? bol : MOCK_BOLETIM);
        } catch {
          setBoletins(MOCK_BOLETIM);
        }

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
              await alunoService.deletarAluno(id);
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

  // Dados para o gráfico de notas
  const labelsNotas = boletins.map(b => (b.periodo || '').replace(' Bimestre', 'º'));
  const valoresNotas = boletins.map(b => Number(b.media_geral) || 0);

  // Dados para o gráfico de frequência
  const totalAulas = presenca?.total_aulas || 0;
  const faltas = presenca?.faltas || 0;
  const presencas = totalAulas - faltas;

  return (
    <ScrollView style={styles.container}>
      {/* Card do Aluno */}
      <View style={styles.card}>
        <Image
          source={{ uri: aluno.fotoUrl || 'https://via.placeholder.com/150' }}
          style={styles.foto}
        />
        <Text style={styles.nome}>{aluno.nome}</Text>
        <Text style={styles.detalhes}>Faixa: {aluno.faixa}</Text>
        <Text style={styles.detalhes}>Sexo: {aluno.sexo || 'Não informado'}</Text>
        <Text style={styles.detalhes}>Altura: {aluno.altura ? `${aluno.altura} cm` : 'Não informada'}</Text>
        <Text style={styles.detalhes}>Bolsa Atleta: {aluno.bolsa_atleta ? 'Sim' : 'Não'}</Text>
        <Text style={styles.detalhes}>Responsável: {responsavel?.nome || 'Não informado'}</Text>
      </View>

      {/* Gráfico de Notas */}
      {boletins.length > 0 && (
        <View style={styles.cardGrafico}>
          <Text style={styles.tituloGrafico}>NOTAS POR BIMESTRE</Text>
          <BarChart
            data={{ labels: labelsNotas, datasets: [{ data: valoresNotas }] }}
            width={screenWidth - 60}
            height={220}
            yAxisLabel=""
            yAxisSuffix=""
            chartConfig={{
              backgroundColor: '#151A22',
              backgroundGradientFrom: '#151A22',
              backgroundGradientTo: '#151A22',
              decimalPlaces: 1,
              color: (opacity = 1) => `rgba(0, 230, 118, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(143, 155, 179, ${opacity})`,
            }}
            style={{ borderRadius: 16, marginVertical: 8 }}
          />
        </View>
      )}

      {/* Gráfico de Frequência */}
      {presenca && (
        <View style={styles.cardGrafico}>
          <Text style={styles.tituloGrafico}>FREQUÊNCIA NOS TREINOS</Text>
          <BarChart
            data={{
              labels: ['Presenças', 'Faltas'],
              datasets: [{ data: [presencas, faltas] }]
            }}
            width={screenWidth - 60}
            height={200}
            yAxisLabel=""
            yAxisSuffix=""
            chartConfig={{
              backgroundColor: '#151A22',
              backgroundGradientFrom: '#151A22',
              backgroundGradientTo: '#151A22',
              decimalPlaces: 0,
              color: (opacity = 1) => `rgba(0, 176, 255, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(143, 155, 179, ${opacity})`,
            }}
            style={{ borderRadius: 16, marginVertical: 8 }}
          />
        </View>
      )}

      {/* Acesso do Responsável */}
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

      {/* Ações */}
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
  cardGrafico: { backgroundColor: '#151A22', borderRadius: 16, padding: 15, marginTop: 20, alignItems: 'center', borderWidth: 1, borderColor: '#1F2937' },
  tituloGrafico: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginBottom: 10, alignSelf: 'flex-start' },
  cardConvidado: { backgroundColor: '#151A22', padding: 20, borderRadius: 16, marginTop: 20, borderWidth: 1, borderColor: '#1F2937' },
  tituloSecao: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  aviso: { color: '#8F9BB3', fontSize: 14, marginBottom: 15 },
  statusVinculado: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#0B0E14', padding: 15, borderRadius: 8, borderWidth: 1, borderColor: '#00E676' },
  textoVinculado: { color: '#00E676', marginLeft: 10, fontSize: 16, fontWeight: 'bold' },
  acoesContainer: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 30, gap: 15 },
  botaoAcao: { flex: 1, backgroundColor: '#151A22', padding: 15, borderRadius: 12, alignItems: 'center', borderWidth: 1 },
  textoAcao: { fontWeight: 'bold', marginTop: 5, fontSize: 14 },
});