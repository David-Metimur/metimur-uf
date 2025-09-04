import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ImageBackground, Image } from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';
import { useDispatch } from 'react-redux';
import { useRouter } from 'expo-router';
import { AntDesign, Feather } from '@expo/vector-icons';
import { login } from '@/src/js/actions/userActions';
import { AppDispatch } from '@/src/js/store';

// Asumiendo que `login` es una acción de Redux que manejas
// en tu store.

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const dispatch: AppDispatch = useDispatch();
  const router = useRouter();

  const handleLogin = () => {
    // Aquí iría la lógica de autenticación real
    console.log('User attempting to log in with:', { email, password });
    
    // Dispatch de la acción de login de Redux
    dispatch(login({ email, password }));

    // Ejemplo de navegación si el login es exitoso
    // router.replace('/(app)');
  };

  const handleForgotPassword = () => {
    router.push("/(auth)/unauthorized");
  };

  const isValid = !email || !password;

  return (
    <ImageBackground
      source={require('../../assets/images/login-background.jpg')} // Reemplaza con la ruta correcta
      style={styles.background}
    >
      <View style={styles.overlay}>
        <Image
          source={require('../../assets/images/sistema-de-gestion-ems.png')} // Reemplaza con la ruta correcta
          style={{
            position: 'absolute',
            top: '15%',
            right: '50%',
            width: 350,
            height: 120,
            resizeMode: 'contain',
            transform: [{ translateX: 175 }, { translateY: -40 }],
          }}
        />
        <View style={styles.formBox}>
          <View style={styles.divImage}>
            <Image
              source={require('../../assets/images/logo-metimur-ems.png')} // Reemplaza con la ruta correcta
              style={styles.logo}
            />
          </View>
          <View style={styles.fields}>
            <TextInput
              label="Correo Electrónico"
              value={email}
              onChangeText={setEmail}
              mode="outlined"
              left={<TextInput.Icon icon={() => <AntDesign name="mail" size={24} color="#555" />} />}
              style={styles.input}
            />
            <TextInput
              label="Contraseña"
              value={password}
              onChangeText={setPassword}
              mode="outlined"
              secureTextEntry={!showPassword}
              left={<TextInput.Icon icon={() => <AntDesign name="lock" size={24} color="#555" />} />}
              right={
                <TextInput.Icon
                  icon={() => showPassword ? <Feather name="eye" size={24} color="#555" /> : <Feather name="eye-off" size={24} color="#555" />}
                  onPress={() => setShowPassword(!showPassword)}
                />
              }
              style={styles.input}
            />
          </View>
          <Button
            mode="contained"
            onPress={handleLogin}
            disabled={isValid}
            style={styles.button}
            labelStyle={styles.buttonText}
          >
            Iniciar Sesión
          </Button>
          <TouchableOpacity onPress={handleForgotPassword}>
            <Text style={styles.forgotPasswordText}>Recuperar Contraseña</Text>
          </TouchableOpacity>
        </View>
        <Image
          source={require('../../assets/images/integrated-metering-platform.png')}
          style={{
            position: 'absolute',
            bottom: '10%',
            right: '50%',
            width: 300,
            height: 100,
            resizeMode: 'contain',
            transform: [{ translateX: 150 }, { translateY: -40 }],
          }}
        />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: 'cover',
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(128, 0, 128, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  formBox: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    width: '90%',
    maxWidth: 400,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  divImage: {
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    width: 250,
    height: 75,
    resizeMode: 'contain',
  },
  fields: {
    marginBottom: 20,
  },
  input: {
    marginBottom: 10,
  },
  button: {
    marginTop: 10,
    paddingVertical: 8,
    borderRadius: 5,
    backgroundColor: '#00abebff',
  },
  buttonText: {
    fontWeight: 'bold',
    color: 'white',
    textTransform: 'uppercase',
    paddingHorizontal: 10,
  },
  forgotPasswordText: {
    marginTop: 15,
    textAlign: 'center',
    color: '#00abebff',
    fontWeight: '600',
  },
});