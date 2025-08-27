import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Image } from 'react-native';
import { Text, TextInput, Button, Card } from 'react-native-paper';
import { getWattsFromComponents } from '../../services/geminiService';

export default function Cuello() {
  const [cpu, setCpu] = useState('');
  const [gpu, setGpu] = useState('');
  const [resolution, setResolution] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCalculate = async () => {
    setLoading(true);

    const prompt = `Analiza si hay cuello de botella entre estos componentes de PC para gaming en ${resolution}:
Procesador: ${cpu}
Tarjeta gráfica: ${gpu}
Resolución: ${resolution}

Considera benchmarks reales, compatibilidad técnica y rendimiento en juegos. Si la combinación es equilibrada, responde "No hay cuello de botella significativo". Si hay cuello de botella, indica qué componente lo causa y por qué. Si alguno no es real, responde "Ingrese componentes reales".`;

    try {
      const reply = await getWattsFromComponents(prompt);
      setResult(reply);
    } catch (error) {
      setResult('Error al conectar con la IA.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 100 }}>
      {}
      <View style={styles.header}>
        <View style={styles.headerTextContainer}>
          <Text style={styles.headerTitle}>CUELLO DE BOTELLA</Text>
          <Text style={styles.headerSubtitle}>CPU + GPU + RESOLUCIÓN</Text>
        </View>
        <Image source={require('../../assets/computador.png')} style={styles.headerIcon} />
      </View>

      {}
      <Card style={styles.card}>
        <Card.Content>
          <TextInput label="Procesador" value={cpu} onChangeText={setCpu} style={styles.input} />
          <TextInput label="Tarjeta gráfica" value={gpu} onChangeText={setGpu} style={styles.input} />
          <TextInput label="Resolución (ej: 1080p, 1440p)" value={resolution} onChangeText={setResolution} style={styles.input} />
          <Button mode="contained" onPress={handleCalculate} loading={loading} style={styles.button}>
            Analizar con IA
          </Button>
        </Card.Content>
      </Card>

      {}
      {result !== '' && (
        <Card style={styles.resultCard}>
          <Card.Content>
            <Text style={styles.resultText}>{result}</Text>
          </Card.Content>
        </Card>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#1a1f22',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#74c434',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    top: 50,
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#000000',
  },
  headerIcon: {
    width: 60,
    height: 60,
    resizeMode: 'contain',
    marginLeft: 10,
  },
  card: {
    backgroundColor: '#2a2f33',
    marginBottom: 20,
    top: 50,
  },
  input: {
    marginBottom: 10,
    backgroundColor: '#d4d4d4ff',
  },
  button: {
    marginTop: 10,
    backgroundColor: '#74c434',
  },
  resultCard: {
    backgroundColor: '#2a2f33',
    top: 49,
    padding: 10,
  },
  resultText: {
    fontSize: 18,
    color: '#74c434',
    textAlign: 'center',
  },
});
