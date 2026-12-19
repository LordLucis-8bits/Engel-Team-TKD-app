import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, ActivityIndicator, Alert, Switch, Dimensions } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { BarChart } from 'react-native-chart-kit';
import { alunoService } from '../../../../src/services/alunoService';
import { estatisticaService } from '../../../../src/services/estatisticaService';
import { aulaService } from '../../../../src/services/aulaService';
import { boletimService } from '../../../../src/services/boletimService';
import { MOCK_BOLETIM, MOCK_PRESENCA, MOCK_ESTATISTICAS_ALUNO } from '../../../../src/utils/mocksDatas';

const screenWidth = Dimensions.get('window').width;

export default function EditarAluno() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [salvando, setSalvando] = useState(false);

  const [nome, setNome] = useState('');
  const [dataNascimento, setDataNascimento] = useState('');
  const [sexo, setSexo] = useState('');
  const [faixa, setFaixa] = useState('');
  const [tipoFaixa, setTipoFaixa] = useState('');
  const [altura, setAltura] = useState('');
  const [bolsa, setBolsa] = useState(false);

  const [estatistica, setEstatistica] = useState(null);
  const [presenca, setPresenca] = useState(null);
  const [boletins, setBoletins] = useState([]);

  useEffect(() => {
    async function carregar() {
      try {
        const dados = await alunoService.buscarAlunoPorId(id);
        setNome(dados.nome || '');
        setDataNascimento(dados.dataNascimento || '');
        setSexo(dados.sexo || '');
        setFaixa(dados.faixa || '');
        setTipoFaixa(dados.tipoFaixa || '');
        setAltura(dados.altura || '');
        setBolsa(dados.bolsa_atleta || false);

        try {
          const est = await estatisticaService.desempenhoAluno(id);
          setEstatistica(est || MOCK_ESTATISTICAS_ALUNO);
        } catch { setEstatistica(MOCK_ESTATISTICAS_ALUNO); }

        try {
          const pres = await aulaService.buscarPresenca(id);
          setPresenca(pres || MOCK_PRESENCA);
        } catch { setPresenca(MOCK_PRESENCA); }

        try {
          const bol = await boletimService.buscarBoletim(id);
          setBoletins(bol && bol.length > 0 ? bol : MOCK_BOLETIM);
        } catch { setBoletins(MOCK_BOLETIM); }

      } catch (error) {
        Alert.alert('Erro', 'Não foi possível carregar os dados do aluno.');
      } finally {
        setLoading(false);
      }
    }
    carregar();
  }, [id]);

  async function handleSalvar() {
    if (!nome || !faixa) {
      Alert.alert('Atenção', 'Nome e faixa são obrigatórios.');
      return;
    }

    setSalvando(true);
    try {
      await alunoService.atualizarAluno(id, {
        nome, dataNascimento, sexo, faixa, tipoFaixa, altura, bolsa_atleta: bolsa
      });
      Alert.alert('Sucesso', 'Aluno atualizado!');
      router.back();
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível atualizar.');
    } finally {
      setSalvando(false);
    }
  }

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#00E676" /></View>;

  const labelsNotas = boletins.map(b => (b.periodo || '').replace(' Bimestre', 'º'));
  const valoresNotas = boletins.map(b => Number(b.media_geral) || 0);

  const totalAulas = presenca?.total_aulas || 0;
  const faltas = presenca?.faltas || 0;
  const presencas = totalAulas - faltas;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.botaoVoltar}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.titulo}>EDITAR ALUNO</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Nome Completo</Text>
        <TextInput style={styles.input} value={nome} onChangeText={setNome} />

        <Text style={styles.label}>Data de Nascimento</Text>
        <TextInput style={styles.input} value={dataNascimento} onChangeText={setDataNascimento} />

        <Text style={styles.label}>Sexo</Text>
        <TextInput style={styles.input} value={sexo} onChangeText={setSexo} />

        <Text style={styles.label}>Faixa</Text>
        <TextInput style={styles.input} value={faixa} onChangeText={setFaixa} />

        <Text style={styles.label}>Tipo de Faixa</Text>
        <TextInput style={styles.input} value={tipoFaixa} onChangeText={setTipoFaixa} />

        <Text style={styles.label}>Altura</Text>
        <TextInput style={styles.input} value={altura} onChangeText={setAltura} keyboardType="numeric" />

        <View style={styles.switchContainer}>
          <Text style={styles.label}>Bolsa Atleta</Text>
          <Switch
            value={bolsa}
            onValueChange={setBolsa}
            trackColor={{ false: '#1F2937', true: '#00E676' }}
            thumbColor="#FFF"
          />
        </View>

        <TouchableOpacity style={styles.botaoSalvar} onPress={handleSalvar} disabled={salvando}>
          {salvando ? <ActivityIndicator color="#0B0E14" /> : <Text style={styles.textoBotao}>SALVAR ALTERAÇÕES</Text>}
        </TouchableOpacity>
      </View>

      {boletins.length > 0 && (
        <View style={styles.cardGrafico}>
          <Text style={styles.tituloGrafico}>NOTAS POR BIMESTRE</Text>
          <BarChart
            data={{ labels: labelsNotas, datasets: [{ data: valoresNotas }] }}
            width={screenWidth - 60}
            height={220}
            yAxisLabel=""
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
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0E14', padding: 20 },
  center: { flex: 1, backgroundColor: '#0B0E14', justifyContent: 'center', alignItems: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', marginTop: 20, marginBottom: 30 },
  botaoVoltar: { marginRight: 15 },
  titulo: { color: '#FFF', fontSize: 22, fontWeight: 'bold' },
  card: { backgroundColor: '#151A22', padding: 20, borderRadius: 16, borderWidth: 1, borderColor: '#1F2937', marginBottom: 20 },
  label: { color: '#8F9BB3', fontSize: 14, marginBottom: 8, fontWeight: '600' },
  input: { backgroundColor: '#0B0E14', color: '#FFF', borderRadius: 8, padding: 15, marginBottom: 20, borderWidth: 1, borderColor: '#1F2937', fontSize: 16 },
  switchContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30, backgroundColor: '#0B0E14', padding: 15, borderRadius: 8, borderWidth: 1, borderColor: '#1F2937' },
  botaoSalvar: { backgroundColor: '#00E676', padding: 16, borderRadius: 8, alignItems: 'center' },
  textoBotao: { color: '#0B0E14', fontSize: 16, fontWeight: 'bold' },
  cardGrafico: { backgroundColor: '#151A22', padding: 15, borderRadius: 16, marginBottom: 20, alignItems: 'center', borderWidth: 1, borderColor: '#1F2937' },
  tituloGrafico: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginBottom: 10, alignSelf: 'flex-start' },
});