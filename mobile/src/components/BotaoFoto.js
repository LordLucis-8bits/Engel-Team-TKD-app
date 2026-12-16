import React from 'react';
import { TouchableOpacity, Text, StyleSheet, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export function BotaoFoto({ onFotoEscolhida, fotoAtual, onEscolherFoto }) {
  return (
    <>
      <TouchableOpacity style={styles.botaoFoto} onPress={onEscolherFoto}>
        <Ionicons name="camera" size={24} color="#00B0FF" />
        <Text style={styles.textoBotaoFoto}>
          {fotoAtual ? 'Trocar Foto' : 'Anexar Foto do Boletim'}
        </Text>
      </TouchableOpacity>
      
      {fotoAtual && (
        <Image source={{ uri: fotoAtual.uri }} style={styles.previewFoto} />
      )}
    </>
  );
}

const styles = StyleSheet.create({ 
    botaoFoto: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0B0E14', padding: 15, borderRadius: 8, borderWidth: 1, borderColor: '#1F2937', marginBottom: 15 },
    textoBotaoFoto: { color: '#FFF', fontWeight: 'bold', marginLeft: 10 }, 
});