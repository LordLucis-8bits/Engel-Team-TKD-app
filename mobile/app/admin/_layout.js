import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function AdminLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs screenOptions={{
      tabBarStyle: {
        backgroundColor: '#151A22',
        borderTopColor: '#1F2937',
        height: 65 + insets.bottom,
        paddingBottom: 10 + insets.bottom,
      },
      tabBarActiveTintColor: '#00E676',
      tabBarInactiveTintColor: '#8F9BB3',
      headerShown: false,
    }}>
      <Tabs.Screen 
        name="dashboard" 
        options={{ title: 'Dashboard', tabBarIcon: ({ color }) => <Ionicons name="stats-chart" size={24} color={color} /> }} 
      />
      <Tabs.Screen 
        name="alunos" 
        options={{ title: 'Alunos', tabBarIcon: ({ color }) => <Ionicons name="people" size={24} color={color} /> }} 
      />
      <Tabs.Screen 
        name="aulas" 
        options={{ title: 'Aulas', tabBarIcon: ({ color }) => <Ionicons name="calendar" size={24} color={color} /> }} 
      />
      <Tabs.Screen 
        name="rankings" 
        options={{ title: 'Ranking', tabBarIcon: ({ color }) => <Ionicons name="trophy" size={24} color={color} /> }} 
      />
      <Tabs.Screen 
        name="competicoes" 
        options={{ title: 'Competições', tabBarIcon: ({ color }) => <Ionicons name="trophy" size={24} color={color} /> }} 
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

      <Tabs.Screen name="aula/nova" options={{ href: null }} />
      <Tabs.Screen name="aula/[id]" options={{ href: null }} />

      <Tabs.Screen name="competicao/nova" options={{ href: null }} />
      <Tabs.Screen name="competicao/[id]" options={{ href: null }} />
    </Tabs>
  );
}