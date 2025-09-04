import { useSelector } from 'react-redux';
import { RootState } from '@/src/js/store'; // Asegúrate de exportar el tipo RootState desde tu store

/**
 * Hook personalizado para acceder al estado de autenticación de Redux.
 *
 * @returns Un objeto con:
 * - `isAuthenticated`: booleano que indica si el usuario tiene un token.
 * - `isLoading`: booleano que indica si el estado de autenticación se está cargando.
 */
export const useAuth = () => {
  // Usamos useSelector para seleccionar la parte 'auth' de tu estado global.
  // Asumimos que tu slice de autenticación se llama 'auth'.
  const authState = useSelector((state: RootState) => state.auth);

  // La lógica para determinar si está autenticado puede variar.
  // Un enfoque común es verificar la existencia de un token.
  const isAuthenticated = !!authState.user;

  // Para saber si está cargando, podemos usar un campo 'status' en el slice.
  // Esto es útil cuando haces una llamada asíncrona para verificar una sesión.
  const isLoading = authState.loading;

  return { isAuthenticated, isLoading };
};
