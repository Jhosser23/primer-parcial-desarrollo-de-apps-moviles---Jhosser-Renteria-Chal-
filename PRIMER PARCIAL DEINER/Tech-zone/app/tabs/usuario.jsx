import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import {
  Avatar,
  List,
  Surface,
  Text,
  Chip,
  IconButton,
  Dialog,
  Portal,
  Button,
} from 'react-native-paper';

export default function Usuario() {
  const [showPassword, setShowPassword] = useState(false);
  const [dialogVisible, setDialogVisible] = useState(false);

  const handleTogglePassword = () => {
    setDialogVisible(true);
  };

  const confirmShowPassword = () => {
    setShowPassword(!showPassword);
    setDialogVisible(false);
  };

  return (
    <Surface style={styles.container}>
      {/* Encabezado */}
      <View style={styles.header}>
        <Avatar.Image size={80} source={require('../../assets/logojr.jpg')} />
        <View style={styles.info}>
          <Text style={styles.name}>Jhosser Rentería</Text>
          <Chip icon="account-circle" style={styles.chip} textStyle={{ color: '#fff' }}>
            Usuario activo
          </Chip>
        </View>
      </View>

      {/* Información */}
      <List.Section>
        <List.Subheader style={styles.subheader}>Tu información</List.Subheader>

        <List.Item
          title="Correo electrónico"
          description="jhosser@gmail.com"
          titleStyle={styles.textWhite}
          descriptionStyle={styles.textGray}
          left={() => <List.Icon icon="email" color="#74c434" />}
        />

        <List.Item
          title="Contraseña"
          description={showPassword ? 'Jhosser1234' : '••••••••••'}
          titleStyle={styles.textWhite}
          descriptionStyle={styles.textGray}
          left={() => <List.Icon icon="lock" color="#74c434" />}
          right={() => (
            <IconButton
              icon={showPassword ? 'eye-off' : 'eye'}
              onPress={handleTogglePassword}
              iconColor="#ccc"
            />
          )}
        />

        <List.Item
          title="Editar perfil"
          titleStyle={styles.textWhite}
          left={() => <List.Icon icon="account-edit" color="#74c434" />}
          onPress={() => console.log('Editar perfil')}
        />

        <List.Item
          title="Cambiar contraseña"
          titleStyle={styles.textWhite}
          left={() => <List.Icon icon="lock-reset" color="#74c434" />}
          onPress={() => console.log('Cambiar contraseña')}
        />
      </List.Section>

      {/* Diálogo de confirmación */}
      <Portal>
        <Dialog visible={dialogVisible} onDismiss={() => setDialogVisible(false)}>
          <Dialog.Title>Mostrar contraseña</Dialog.Title>
          <Dialog.Content>
            <Text>¿Estás seguro que deseas mostrar tu contraseña?</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setDialogVisible(false)}>Cancelar</Button>
            <Button onPress={confirmShowPassword}>Aceptar</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </Surface>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1f22',
    padding: 10,
    paddingTop: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingTop: 20,
  },
  info: {
    marginLeft: 15,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  chip: {
    marginTop: 5,
    backgroundColor: '#2a2f33',
  },
  subheader: {
    color: '#ccc',
  },
  textWhite: {
    color: '#ffffff',
  },
  textGray: {
    color: '#cccccc',
  },
});
