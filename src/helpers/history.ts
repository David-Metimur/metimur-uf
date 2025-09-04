import axios from 'axios';
import * as FileSystem from 'expo-file-system';
import { router } from 'expo-router';

// This is a simple in-memory cache for demonstration.
// For production, use a more robust solution like redux-persist.
let token: string | null = null;
let expiresAt: number | null = null;

const getTokenAndExpiresAt = async () => {
  try {
    const tokenFile = await FileSystem.readAsStringAsync(`${FileSystem.documentDirectory}token.txt`);
    const expiresFile = await FileSystem.readAsStringAsync(`${FileSystem.documentDirectory}expires.txt`);
    
    token = tokenFile;
    expiresAt = parseInt(expiresFile, 10);

  } catch (error) {
    // Files might not exist yet, which is fine
    console.log('No token or expires file found, user might not be logged in.', error);
    token = null;
    expiresAt = null;
  }
};

const isTokenExpired = () => {
  if (!expiresAt) return true;
  return new Date() > new Date(expiresAt);
};

// Interceptor para peticiones (request interceptor)
axios.interceptors.request.use(
  async (config) => {
    await getTokenAndExpiresAt();

    if (isTokenExpired()) {
      // Clear token and redirect to login
      token = null;
      expiresAt = null;
      
      // Navigate to the login screen using Expo Router
      router.replace('/(auth)/login'); 

    } else {
      if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para respuestas (response interceptor)
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 403) {
      // Redirect to unauthorized page
      router.replace('/(auth)/unauthorized'); // Assumes you have this route set up
    } else if (error.response && error.response.status === 401) {
      // Clear token and redirect to login
      token = null;
      expiresAt = null;
      
      // Navigate to the login screen using Expo Router
      router.replace('/(auth)/login');
    }

    return Promise.reject(error);
  }
);

export default axios;