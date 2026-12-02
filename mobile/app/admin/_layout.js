import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function AdminLayout() {
  return (
    <Tabs screenOptions={{ 
      tabBarStyle: { backgroundColor: '#161F38', borderTopColor: '#2A3A5C', height: 60, paddingBottom: 10 },
      tabBarActiveTintColor: '#FFD700', // Dourado
      tabBarInactiveTintColor: '#888',
      headerShown: false 
    }}>
      <Tabs.Screen 
        name="dashboard" 
        options={{ title: 'Painel', tabBarIcon: ({ color }) => <Ionicons name="stats-chart" size={24} color={color} /> }} 
      />
      <Tabs.Screen 
        name="alunos" 
        options={{ title: 'Alunos', tabBarIcon: ({ color }) => <Ionicons name="people" size={24} color={color} /> }} 
      />
      <Tabs.Screen 
        name="competicoes" 
        options={{ title: 'Ranking', tabBarIcon: ({ color }) => <Ionicons name="trophy" size={24} color={color} /> }} 
      />
      <Tabs.Screen 
        name="relatorios" 
        options={{ title: 'Relatorio', tabBarIcon: ({ color }) => <Ionicons name="settings" size={24} color={color} /> }} 
      />
    </Tabs>
  );
}