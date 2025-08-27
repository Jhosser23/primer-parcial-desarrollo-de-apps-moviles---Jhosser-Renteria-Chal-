import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Image } from 'react-native';
import { Text, TextInput, Button, Card } from 'react-native-paper';
import { getWattsFromComponents } from '../../services/geminiService';

export default function Fuente() {
  const [motherboard, setMotherboard] = useState('');
  const [cpu, setCpu] = useState('');
  const [gpu, setGpu] = useState('');
  const [ram, setRam] = useState('');
  const [storage, setStorage] = useState('');
  const [fans, setFans] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCalculate = async () => {
    setLoading(true);
    const prompt = `Calcula el consumo mínimo en watts de una PC con los siguientes componentes:
    Placa base: ${motherboard}
    Procesador: ${cpu}
    Tarjeta gráfica: ${gpu}
    RAM: ${ram}
    Almacenamiento: ${storage}
    Ventiladores: ${fans}
    
    Solo responde con el número mínimo de watts necesarios. Si alguno de los componentes no es real o válido, responde con un mensaje coherente como "Ingrese componentes reales" o "Uno de los componentes no existe o fue ingresado incorrectamente".`;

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
    <ScrollView style={styles.container}>
      {}
      <View style={styles.header}>
        <View style={styles.headerTextContainer}>
          <Text style={styles.headerTitle}>CALCULADORA PSU</Text>
          <Text style={styles.headerSubtitle}>INGRESE SUS COMPONENTES</Text>
        </View>
        <Image source={require('../../assets/fuente.png')} style={styles.headerIcon} />
      </View>

      {}
      <Card style={styles.card}>
        <Card.Content>
          <TextInput label="Placa base" value={motherboard} onChangeText={setMotherboard} style={styles.input} />
          <TextInput label="Procesador" value={cpu} onChangeText={setCpu} style={styles.input} />
          <TextInput label="Tarjeta gráfica" value={gpu} onChangeText={setGpu} style={styles.input} />
          <TextInput label="RAM (GB)" value={ram} onChangeText={setRam} style={styles.input} keyboardType="numeric" />
          <TextInput label="Almacenamiento" value={storage} onChangeText={setStorage} style={styles.input} />
          <TextInput label="Ventiladores (cantidad)" value={fans} onChangeText={setFans} style={styles.input} keyboardType="numeric" />
          <Button mode="contained" onPress={handleCalculate} loading={loading} style={styles.button}>
            Calcular con IA
          </Button>
        </Card.Content>
      </Card>

      {}
      {result !== '' && (
        <Card style={styles.resultCard}>
          <Card.Content>
            <Text style={styles.resultText}>la cantidad minima de energia que requiere tu pc es de {result} watts</Text>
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
    backgroundColor: '#e2e2e2ff',
  },
  button: {
    marginTop: 10,
    backgroundColor: '#74c434',
  },
  resultCard: {
    backgroundColor: '#2a2f33',
    padding: 10,
    top: 49,
  },
  resultText: {
    fontSize: 18,
    color: '#74c434',
    textAlign: 'center',
    
  },
});
