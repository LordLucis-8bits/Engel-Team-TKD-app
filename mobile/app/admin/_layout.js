import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function AdminLayout() {
  return (
    <Tabs screenOptions={{ 
      tabBarStyle: { backgroundColor: '#151A22', borderTopColor: '#1F2937', height: 65, paddingBottom: 10 },
      tabBarActiveTintColor: '#00E676',
      tabBarInactiveTintColor: '#8F9BB3',
      headerShown: false 
    }}>
      <Tabs.Screen 
        name="dashboard" 
        options={{ title: 'Dashboard', tabBarIcon: ({ color }) => <Ionicons name="stats-chart" size={24} color={color} /> }} 
      />
      <Tabs.Screen 
        name="aulas" 
        options={{ title: 'Aulas', tabBarIcon: ({ color }) => <Ionicons name="stats-chart" size={24} color={color} /> }} 
      />
      <Tabs.Screen 
        name="alunos" 
        options={{ title: 'Alunos', tabBarIcon: ({ color }) => <Ionicons name="people" size={24} color={color} /> }} 
      />
      <Tabs.Screen 
        name="responsaveis" 
        options={{ title: 'Responsaveis', tabBarIcon: ({ color }) => <Ionicons name="grid" size={24} color={color} /> }} 
      />
      <Tabs.Screen 
        name="relatorios" 
        options={{ title: 'Relatórios', tabBarIcon: ({ color }) => <Ionicons name="document-text" size={24} color={color} /> }} 
      />

      <Tabs.Screen name="aluno/novo" options={{ href: null }} />
      <Tabs.Screen name="aluno/editar/[id]" options={{ href: null }} />
      <Tabs.Screen name="aluno/[id]" options={{ href: null }} />
      
      <Tabs.Screen name="responsavel/editar/[id]" options={{ href: null }} />
      <Tabs.Screen name="responsavel/[id]" options={{ href: null }} />

      <Tabs.Screen name="aulas/nova" options={{ href: null }} />
      <Tabs.Screen name="aulas/[id]" options={{ href: null }} />

      <Tabs.Screen name="competicoes/nova" options={{ href: null }} />
      <Tabs.Screen name="competicoes/[id]" options={{ href: null }} />
    </Tabs>
  );
}