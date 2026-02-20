import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AppProvider } from '../src/context/AppContext';

export default function RootLayout() {
  return (
    <AppProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen 
          name="onboarding" 
          options={{ presentation: 'modal' }} 
        />
        <Stack.Screen 
          name="meal/[id]" 
          options={{ presentation: 'card' }} 
        />
      </Stack>
    </AppProvider>
  );
}
