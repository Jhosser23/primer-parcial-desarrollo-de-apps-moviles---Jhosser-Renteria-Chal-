import React from 'react';
import { ScrollView, StyleSheet, Image, View } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { useRouter } from 'expo-router';

export default function Home() {
  const router = useRouter();

  const cerrarSesion = () => {
    router.replace('/login');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.headerText}>BIENVENIDO A TECH-ZONE</Text>
        <Image source={require('../../assets/logojr.jpg')} style={styles.headerLogo} />
      </View>

      <Text style={styles.subtitle}>
        La zona de ayuda perfecta para jugadores y entusiastas del PC
      </Text>

      <Image source={require('../..//assets/ghost.png')} style={styles.ghost} />

      <Button mode="contained" onPress={() => router.push('../tabs/menu')} style={styles.button}>
        Comenzar
      </Button>

      <Button mode="outlined" onPress={cerrarSesion} style={styles.logout}>
        Cerrar sesión
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#1a1f22',
    flexGrow: 1,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingTop: 99,
  },
  headerText: {
    fontSize: 31,
    fontWeight: 'bold',
    color: '#ffffff',
    flex: 1,
    left: 10,
  },
  headerLogo: {
    width: 120,
    height: 100,
    resizeMode: 'contain',
    borderRadius: 20,
  },
  subtitle: {
    fontSize: 26,
    color: '#74c434',
    textAlign: 'center',
    marginBottom: 20,
  },
  ghost: {
    width: 350,
    height: 350,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: 0,
  },
  button: {
    backgroundColor: '#74c434',
    marginBottom: 15,
  },
  logout: {
    borderColor: '#74c434',
  },
});
