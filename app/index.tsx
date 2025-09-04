import { Redirect, useRootNavigationState } from 'expo-router';
import { ActivityIndicator } from 'react-native';
import { useAuth } from '@/src/hooks/useAuth';

export default function Index() {
  // Este hook es un ejemplo. Deberías tener tu propia lógica para
  // determinar si el usuario está autenticado.
  // Podría venir de Redux, Context, AsyncStorage, etc.
  // Ahora usamos nuestro hook personalizado que lee desde Redux.
  const { isAuthenticated, isLoading } = useAuth();

  const navigationState = useRootNavigationState();

  // Muestra un spinner mientras se carga el estado de autenticación
  // o mientras el navegador se está inicializando.
  if (isLoading || !navigationState?.key) {
    return <ActivityIndicator style={{ flex: 1 }} />;
  }

  // Si el usuario está autenticado, redirige a la pantalla principal de la app.
  // Si no, redirige a la pantalla de login.
  return <Redirect href={isAuthenticated ? '/(app)' : '/(auth)/login'} />;
}
