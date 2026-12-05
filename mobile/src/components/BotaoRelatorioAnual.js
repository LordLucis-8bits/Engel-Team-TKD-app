import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export function BotaoRelatorioAnual({ onGerarPDF, loading }) {
  return (
    <TouchableOpacity 
      style={styles.botao} 
      onPress={onGerarPDF} 
      disabled={loading}
    >
      {loading ? (
        <ActivityIndicator size="small" color="#0B0E14" />
      ) : (
        <>
          <Ionicons name="document-text-outline" size={18} color="#0B0E14" style={{ marginRight: 6 }} />
          <Text style={styles.texto}>EMITIR PDF</Text>
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  botao: {
    backgroundColor: '#00E676',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginTop: 10,
  },
  texto: {
    color: '#0B0E14',
    fontWeight: 'bold',
    fontSize: 14,
  }
});