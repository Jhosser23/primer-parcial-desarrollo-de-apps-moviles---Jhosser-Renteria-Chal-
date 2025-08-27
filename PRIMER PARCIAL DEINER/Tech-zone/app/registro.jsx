// app/registro.jsx
import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FontAwesome, MaterialCommunityIcons } from '@expo/vector-icons';

export default function Registro() {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [contraseña, setContraseña] = useState('');
  const router = useRouter();

  const handleRegistro = async () => {
    if (!nombre || !correo || !contraseña) {
      Alert.alert('Error', 'Por favor completa todos los campos.');
      return;
    }

    try {
      const usuariosGuardados = await AsyncStorage.getItem('usuarios');
      const usuarios = usuariosGuardados ? JSON.parse(usuariosGuardados) : [];

      const correoExistente = usuarios.find(u => u.correo === correo);
      if (correoExistente) {
        Alert.alert('Error', 'Ya existe una cuenta con ese correo electrónico.');
        return;
      }

      const nuevoUsuario = { nombre, correo, contraseña };
      usuarios.push(nuevoUsuario);
      await AsyncStorage.setItem('usuarios', JSON.stringify(usuarios));

      Alert.alert('Éxito', 'Registro exitoso. Ahora puedes iniciar sesión.');
      router.push('/login');
    } catch (error) {
      Alert.alert('Error', 'Hubo un problema al registrar el usuario.');
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>SESIÓN DE REGISTRO</Text>

      <TextInput
        label="Nombre"
        value={nombre}
        onChangeText={setNombre}
        style={styles.input}
        mode="outlined"
      />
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
      <Button mode="contained" onPress={handleRegistro} style={styles.button}>
        REGISTRARSE
      </Button>

      <Text style={styles.link} onPress={() => router.push('/login')}>
        ¿Ya tienes cuenta? Inicia sesión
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
