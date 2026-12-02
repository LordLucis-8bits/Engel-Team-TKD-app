import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function ProfessorLayout() {
  return (
    <Tabs screenOptions={{ 
      tabBarStyle: { backgroundColor: '#161F38', borderTopColor: '#2A3A5C', height: 60, paddingBottom: 10 },
      tabBarActiveTintColor: '#FFD700', // Dourado
      tabBarInactiveTintColor: '#888',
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
      <Tabs.Screen 
       name="reforco" 
       options={{
          title: 'Atividades de Reforço', 
          tabBarIcon: ({ color }) =>
          <Ionicons name="trophy" size={24} color={color} /> 
        }} 
      />
    </Tabs>
  );
}