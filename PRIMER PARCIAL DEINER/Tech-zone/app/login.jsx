// app/login.jsx
import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FontAwesome, MaterialCommunityIcons } from '@expo/vector-icons';

export default function Login() {
  const [correo, setCorreo] = useState('');
  const [contraseña, setContraseña] = useState('');
  const router = useRouter();

  const handleLogin = async () => {
    if (!correo || !contraseña) {
      Alert.alert('Error', 'Por favor completa todos los campos.');
      return;
    }

    try {
      const usuariosGuardados = await AsyncStorage.getItem('usuarios');
      const usuarios = usuariosGuardados ? JSON.parse(usuariosGuardados) : [];

      const usuarioValido = usuarios.find(u => u.correo === correo && u.contraseña === contraseña);

      if (usuarioValido) {
        Alert.alert('Éxito', 'Inicio de sesión exitoso');
        router.push('../menus/home');
      } else {
        Alert.alert('Error', 'Correo o contraseña incorrectos');
      }
    } catch (error) {
      Alert.alert('Error', 'Hubo un problema al iniciar sesión.');
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>INICIO DE SESIÓN</Text>

      <TextInput
        label="Correo electrónico"
        value={correo}
        onChangeText={setCorreo}
        style={styles.input}
        mode="outlined"
      />
      <TextInput
        label="Contraseña"
        value={contraseña}
        onChangeText={setContraseña}
        secureTextEntry
        style={styles.input}
        mode="outlined"
      />
      <Button mode="contained" onPress={handleLogin} style={styles.button}>
        INGRESAR
      </Button>

      <Text style={styles.link}>¿Olvidaste tu contraseña?</Text>
      <Text style={styles.link} onPress={() => router.push('/registro')}>
        ¿No tienes cuenta? Regístrate
      </Text>

      <View style={styles.altLoginContainer}>
        <Text style={styles.altLoginText}>Otras opciones</Text>
        <View style={styles.altLoginBox}>
          <MaterialCommunityIcons name="google" size={40} color="#ffffff" />
          <FontAwesome name="apple" size={40} color="#ffffff" />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1f22',
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 30,
  },
  
  input: {
    marginBottom: 15,
    backgroundColor: '#ffffff',
  },
  button: {
    backgroundColor: '#74c434',
    marginBottom: 15,
  },
  link: {
    color: '#74c434',
    textAlign: 'center',
    marginTop: 10,
  },
  altLoginContainer: {
    marginTop: 30,
    alignItems: 'center',
  },
  altLoginText: {
    color: '#ffffff',
    fontSize: 16,
    marginBottom: 10,
  },
  altLoginBox: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#2a2f33',
    padding: 15,
    borderRadius: 10,
    width: '80%',
  },
});
