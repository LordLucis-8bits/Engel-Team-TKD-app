import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function AdminLayout() {
  const insets = useSafeAreaInsets(); 

  return (
    <SafeAreaProvider>
      <StatusBar style="light" backgroundColor="#0B0E14" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="cadastro" />
      </Stack>
    </SafeAreaProvider>
  );
}