import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Linking, Alert, ActivityIndicator,Share } from 'react-native';
import { adminService } from '../services/adminService';

export function BotaoGerarConvite() {
  const [loading, setLoading] = useState(false);
  const [ultimoCodigo, setUltimoCodigo] = useState(null);
  
  async function handleGerarEEnviarWhatsApp() {
    setLoading(true);
    try {
        const resposta = await adminService.gerarConvite();    
        const codigo = resposta.convite.codigo;     
        setUltimoCodigo(codigo);
            
        const mensagem = 
            `Olá! Segue o seu código de acesso exclusivo para cadastrar o atleta no aplicativo da equipe:\n\n` +
            `*Código:* ${codigo}\n\n` + `Abra o app, toque em "Primeiro Acesso" e informe este código. Ele é válido por 3 dias.`;
        
            const urlWhatsApp = `https://wa.me{encodeURIComponent(mensagem)}`;
            const podeAbrir = await Linking.canOpenURL(urlWhatsApp);
        
            if (podeAbrir) {  
                await Linking.openURL(urlWhatsApp);      
            } else {   
                await Share.share({ message: mensagem });
            }
        
        } catch (error) {
            console.error('Erro ao gerar convite:', error);
            Alert.alert('Erro', 'Não foi possível gerar o convite. Verifique sua conexão.');
        } finally {
            setLoading(false);
        }
    }
        
    return (
    <View style={styles.container}>
        <TouchableOpacity 
            style={styles.botao} 
            onPress={handleGerarEEnviarWhatsApp}
            disabled={loading}
            > 
            {loading ? (
                <ActivityIndicator color="#0A1128" /> ) : (
                <Text style={styles.textoBotao}>+ GERAR CONVITE E ENVIAR NO WHATSAPP</Text>
            )}
        </TouchableOpacity>
        
        {ultimoCodigo && (
            <View style={styles.boxCodigo}>
                <Text style={styles.labelCodigo}>Último código gerado:</Text>
                <Text style={styles.valorCodigo}>{ultimoCodigo}</Text>
            </View>
        )}
    </View>
    );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  botao: {
    backgroundColor: '#25D366', 
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },
  textoBotao: {
    color: '#0A1128',
    fontWeight: 'bold',
    fontSize: 14,
  },
  boxCodigo: {
    backgroundColor: '#161F38',
    marginTop: 10,
    padding: 12,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#25D366',
  },
  labelCodigo: {
    color: '#AAA',
    fontSize: 13,
  },
  valorCodigo: {
    color: '#FFD700',
    fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: 1,
  }
});
