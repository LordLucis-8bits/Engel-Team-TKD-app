import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function ProfessorLayout() {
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
        name="alunos" 
        options={{ 
          title: 'Meus Alunos', 
          tabBarIcon: ({ color }) => 
          <Ionicons name="people" size={24} color={color} /> 
        }} 
      />
      <Tabs.Screen 
        name="perfil" 
        options={{ 
          title: 'Perfil', 
          tabBarIcon: ({ color }) => 
          <Ionicons name="person" size={24} color={color} /> 
        }} 
      />

      <Tabs.Screen name="professor/[id]" options={{ href: null }} />
      <Tabs.Screen name="professor/alunos" options={{ href: null }} />
      <Tabs.Screen name="professor/lancar/[id]" options={{ href: null }} />
      <Tabs.Screen name="professor/historico/[id].js" options={{ href: null }} />

    </Tabs>
  );
}