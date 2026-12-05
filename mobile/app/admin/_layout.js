import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function AdminLayout() {
  return (
    <Tabs screenOptions={{ 
      tabBarStyle: { 
        backgroundColor: '#151A22', 
        borderTopColor: '#1F2937', 
        height: 60, 
        paddingBottom: 10 
      },
      
      tabBarActiveTintColor: '#00E676', 
      tabBarInactiveTintColor: '#8F9BB3', 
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