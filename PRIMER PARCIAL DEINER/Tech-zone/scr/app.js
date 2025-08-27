// App.js
import { PaperProvider, MD3LightTheme } from 'react-native-paper';
import { Slot } from 'expo-router';

const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#007bff',       // Azul principal
    secondary: '#6c757d',     // Gris secundario
    background: '#f4f4f4',    // Fondo claro
    surface: '#ffffff',       // Cards y elementos
    text: '#333333',          // Texto principal
  },
};

export default function App() {
  return (
    <PaperProvider theme={theme}>
      <Slot />
    </PaperProvider>
  );
}
