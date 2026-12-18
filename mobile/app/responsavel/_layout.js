import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons'; 
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ResponsavelLayout() {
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
      <Tabs.Screen
        name="competicao"
        options={{
          title: 'Competição',
          tabBarIcon: ({ color }) => <Ionicons name="person" size={24} color={color} />
        }}
      />
    </Tabs>
  );
}