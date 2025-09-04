import axios from 'axios';
import { UserActionTypes } from '../contants/userActions';
import { router } from 'expo-router';
import Toast from 'react-native-toast-message';
import { removeData, storeData } from '@/src/helpers/storage';
import { AppDispatch } from '../store';
import getToken from '@/src/helpers/auth';
import { showCorporatives } from '.';

interface data {
  email: string;
  password: string;
}

export const login = (user: data) => {
  return async (dispatch: AppDispatch) => {
    dispatch(loginStarted(user));
    try {
      const response = await axios.post('https://api.dev.metimur.mx/api/auth/login', {
        email: user.email,
        password: user.password,
        remember_me: false,
      });

      const { access_token, personal_info, user_status, home_url } = response.data;
      
      // Añade la verificación aquí para el caso de credenciales inválidas
      if (user_status === 0) {
        dispatch(loginFailure('Credenciales inválidas.'));
        Toast.show({
          type: 'error',
          text1: 'Error de inicio de sesión',
          text2: 'El usuario no existe o está inactivo.',
        });
        return; // Detiene la ejecución aquí
      }
      
      // Si user_status no es 0, el inicio de sesión fue exitoso
      await storeData('access_token', access_token);
      await storeData('user_data', JSON.stringify(personal_info));
      
      dispatch(loginSuccess({
        ...personal_info,
        home_url: home_url,
      }));
      dispatch(showCorporatives());
      
      router.replace('/(app)');

    } catch (error: any) {
      dispatch(loginFailure(error));
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: error.response?.data?.message || 'Ocurrió un error inesperado. Intenta de nuevo.',
      });
    }
  };
};

export const loginStarted = (user: any) => ({
  type: UserActionTypes.USER_LOGIN_STARTED,
  user,
});

export const loginSuccess = (user: any) => ({
  type: UserActionTypes.USER_LOGIN_SUCCESS,
  user,
});

export const loginFailure = (error: any) => ({
  type: UserActionTypes.USER_LOGIN_FAILURE,
  error,
});

// Logout action
export const logout = () => {
  return async (dispatch: AppDispatch) => {
    try {
      const token = await getToken();
      if (token) {
        await axios.post(
          'https://api.dev.metimur.mx/api/auth/logout',
          {},
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }
    } catch (error) {
      console.error('Logout API call failed, but clearing local data anyway:', error);
    } finally {
      // Limpia todos los datos de sesión almacenados.
      await removeData('access_token');
      await removeData('user_data');
      
      // Puedes guardar otras preferencias si es necesario,
      // como el idioma, si no están en tu store de Redux.
      // await storeData('prefLang', 'es');
      
      dispatch(logoutSuccess());
      // Redirige al usuario a la pantalla de login
      router.replace('/(auth)/login');
    }
  };
};

export const logoutSuccess = () => ({
  type: UserActionTypes.USER_LOGOUT_SUCCESS,
});