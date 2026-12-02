import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import { AuthProvider } from '../src/context/AuthContext';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
const queryClient = new QueryClient();
export default function RootLayout() {
 return (
 <GestureHandlerRootView style={{ flex: 1 }}>   
 <QueryClientProvider client={queryClient}>
 <AuthProvider>
 <Stack>
 <Stack.Screen name="index" options={{ title: 'Home' }} />
 <Stack.Screen name="events/index" options={{ title: 'Events' }} />
 <Stack.Screen name="login" options={{ title: 'Sign in' }} />
 <Stack.Screen name="account" options={{ title: 'Account' }} />
 </Stack>
 </AuthProvider>
 </QueryClientProvider>
 </GestureHandlerRootView>
 );
}
