import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ProfessorLayout() {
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
        name="alunos" 
        options={{ title: 'Meus Alunos', tabBarIcon: ({ color }) => <Ionicons name="people" size={24} color={color} /> }} 
      />
      <Tabs.Screen 
        name="perfil" 
        options={{ title: 'Perfil', tabBarIcon: ({ color }) => <Ionicons name="person" size={24} color={color} /> }} 
      />
      <Tabs.Screen name="lancar/[id]" options={{ href: null }} />
      <Tabs.Screen name="historico/[id]" options={{ href: null }} />
    </Tabs>
  );
}