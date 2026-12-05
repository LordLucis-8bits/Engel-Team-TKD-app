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