import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons'; 

export default function ResponsavelLayout() {
  return (
    <Tabs screenOptions={{ tabBarStyle: { backgroundColor: '#161F38', borderTopColor: '#2A3A5C' },
      tabBarActiveTintColor: '#FFD700',
      tabBarInactiveTintColor: '#888',
      headerShown: false 
    }}>
      <Tabs.Screen 
        name="meu-atleta" 
        options={{ 
          title: 'Início',
          tabBarIcon: ({ color }) => <Ionicons name="home" size={24} color={color} />
        }} 
      />
      <Tabs.Screen 
        name="boletim" 
        options={{ 
          title: 'Boletim',
          tabBarIcon: ({ color }) => <Ionicons name="document-text" size={24} color={color} />
        }} 
      />
      <Tabs.Screen 
        name="reforco" 
        options={{ 
          title: 'Reforço',
          tabBarIcon: ({ color }) => <Ionicons name="school" size={24} color={color} />
        }} 
      />
      <Tabs.Screen
        name="perfil"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ color }) => <Ionicons name="person" size={24} color={color} />
        }}
      />
    </Tabs>
  );
}