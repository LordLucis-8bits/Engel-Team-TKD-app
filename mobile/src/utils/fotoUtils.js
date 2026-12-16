import * as ImagePicker from 'expo-image-picker';
import { Alert } from 'react-native';

export async function escolherFoto() {
  const permissao = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permissao.granted) {
    Alert.alert('Permissão necessária', 'Precisamos de acesso à sua galeria.');
    return null;
  }

  const resultado = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsEditing: true,
    quality: 0.7,
  });

  if (!resultado.canceled) {
    return resultado.assets[0];
  }
  return null;
}