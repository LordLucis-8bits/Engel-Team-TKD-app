import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const api = axios.create({
  baseURL: 'http://192.168.3.74:3000', 
});

//Antes de cada requisição, ele pega o token e coloca no Header
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('@auth:token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});