import React from 'react';
import { View, StyleSheet } from 'react-native';
import { List, Switch, Divider, Surface, Text } from 'react-native-paper';

export default function Configuraciones() {
  const [notificaciones, setNotificaciones] = React.useState(true);
  const [modoOscuro, setModoOscuro] = React.useState(true);

  return (
    <Surface style={styles.container}>
      <Text style={styles.title}>Configuraciones</Text>

      <List.Item
        title="Notificaciones"
        titleStyle={styles.text}
        left={() => <List.Icon icon="bell" color="#74c434" />}
        right={() => (
          <Switch value={notificaciones} onValueChange={() => setNotificaciones(!notificaciones)} />
        )}
      />
      <Divider />

      <List.Item
        title="Modo oscuro"
        titleStyle={styles.text}
        left={() => <List.Icon icon="theme-light-dark" color="#74c434" />}
        right={() => (
          <Switch value={modoOscuro} onValueChange={() => setModoOscuro(!modoOscuro)} />
        )}
      />
      <Divider />

      <List.Item
        title="Idioma"
        description="Español"
        titleStyle={styles.text}
        descriptionStyle={styles.description}
        left={() => <List.Icon icon="translate" color="#74c434" />}
      />
      <Divider />
    </Surface>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1f22',
    padding: 10,
    paddingTop: 50,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 20,
  },
  text: {
    color: '#ffffff',
  },
  description: {
    color: '#ccc',
  },
});
