import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { BarChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get("window").width;

export default function MeuAtleta() {
  const dadosAluno = {
    nome: "JOÃOZINHO",
    faixa: "Azul",
    idade: "12 anos",
    bolsaAtleta: true,
    presenca: "94%",
    notas: [7.5, 8.9], 
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>MEU ATLETA</Text>
        <Text style={styles.headerSubtitle}>Responsável: Carlos Silva</Text>
      </View>

      <View style={styles.cardAtleta}>
        <Image 
          source={{ uri: 'https://via.placeholder.com/150' }} 
          style={styles.fotoAtleta} 
        />
        {dadosAluno.bolsaAtleta && (
          <View style={styles.seloBolsa}>
            <Text style={styles.seloTexto}>🏅 BOLSA ATLETA</Text>
          </View>
        )}
        <Text style={styles.nomeAtleta}>{dadosAluno.nome}</Text>
        <Text style={styles.detalhesAtleta}>Faixa {dadosAluno.faixa} • {dadosAluno.idade}</Text>
        
        <View style={styles.badgePresenca}>
          <Text style={styles.textoPresenca}>🔥 {dadosAluno.presenca} treinos</Text>
        </View>
      </View>

      {/* Gráfico de Notas */}
      <View style={styles.cardGrafico}>
        <Text style={styles.tituloGrafico}>NOTAS POR BIMESTRE</Text>
        <BarChart
          data={{
            labels: ["1º Bim", "2º Bim"],
            datasets: [{ data: dadosAluno.notas }]
          }}
          width={screenWidth - 60} 
          height={220}
          yAxisLabel=""
          yAxisSuffix=""
          chartConfig={{
            backgroundColor: "#1A2238",
            backgroundGradientFrom: "#1A2238",
            backgroundGradientTo: "#1A2238",
            decimalPlaces: 1,
            color: (opacity = 1) => `rgba(255, 215, 0, ${opacity})`, 
            labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
            barPercentage: 0.6,
          }}
          style={{
            marginVertical: 8,
            borderRadius: 16,
          }}
        />
      </View>

      {/* Botão de Ação */}
      <TouchableOpacity style={styles.botaoBoletim}>
        <Text style={styles.textoBotaoBoletim}>📸 ANEXAR FOTO DO BOLETIM</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A1128', 
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 20,
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: '#AAA',
    fontSize: 14,
  },
  cardAtleta: {
    backgroundColor: '#161F38',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#2A3A5C',
  },
  fotoAtleta: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  seloBolsa: {
    backgroundColor: '#FFD700',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    position: 'absolute',
    top: 20,
    left: 20,
  },
  seloTexto: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 12,
  },
  nomeAtleta: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 10,
  },
  detalhesAtleta: {
    color: '#AAA',
    fontSize: 16,
    marginBottom: 10,
  },
  badgePresenca: {
    backgroundColor: '#E63946',
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 20,
  },
  textoPresenca: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  cardGrafico: {
    backgroundColor: '#161F38',
    borderRadius: 16,
    padding: 15,
    marginBottom: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2A3A5C',
  },
  tituloGrafico: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    alignSelf: 'flex-start',
  },
  botaoBoletim: {
    backgroundColor: '#25D366', 
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    marginBottom: 40,
  },
  textoBotaoBoletim: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});