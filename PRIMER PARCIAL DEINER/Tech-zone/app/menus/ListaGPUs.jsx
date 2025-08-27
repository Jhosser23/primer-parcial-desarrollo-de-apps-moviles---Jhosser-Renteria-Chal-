import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Appbar, List, Avatar, ActivityIndicator, Surface } from 'react-native-paper';

export default function ListaGPUs() {
  const [loading, setLoading] = useState(true);
  const [gpus, setGpus] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      setGpus([
        {
          tier: 'Gama Alta',
          items: [
            { name: 'NVIDIA RTX 5090', desc: 'Máximo rendimiento para 4K gaming.' },
            { name: 'AMD Radeon RX 9070 XT', desc: 'Potente y eficiente para tareas exigentes.' },
            { name: 'NVIDIA RTX 4080 Super', desc: 'Ideal para creadores y gamers extremos.' },
            { name: 'AMD Radeon RX 7900 XTX', desc: 'Gran rendimiento en juegos AAA.' },
            { name: 'NVIDIA RTX 4070 Ti Super', desc: 'Equilibrio entre potencia y consumo.' },
          ],
        },
        {
          tier: 'Gama Media',
          items: [
            { name: 'AMD Radeon RX 7600', desc: 'Excelente para 1080p y 1440p.' },
            { name: 'NVIDIA RTX 3050', desc: 'Buena opción para gaming casual.' },
            { name: 'AMD Radeon RX 6600', desc: 'Gran calidad-precio para gamers.' },
            { name: 'NVIDIA GTX 1660 Super', desc: 'Rendimiento sólido sin ray tracing.' },
            { name: 'AMD Radeon RX 6500 XT', desc: 'Ideal para presupuestos ajustados.' },
          ],
        },
        {
          tier: 'Gama Baja',
          items: [
            { name: 'NVIDIA GeForce GT 1030', desc: 'Para tareas básicas y multimedia.' },
            { name: 'AMD Radeon RX 580', desc: 'Aún útil para gaming ligero.' },
            { name: 'Intel Arc A380', desc: 'Alternativa económica con buen soporte.' },
            { name: 'NVIDIA GTX 1050 Ti', desc: 'Popular en PCs de entrada.' },
            { name: 'AMD Radeon RX 550', desc: 'Suficiente para juegos poco exigentes.' },
          ],
        },
      ]);
      setLoading(false);
    }, 1500);
  }, []);

  return (
    <View style={styles.container}>
      <Appbar.Header style={styles.header}>
        <Appbar.Content
          title="Lista de GPUs calidad precio en el mercado"
          subtitle="Calidad - Precio 2025"
          titleStyle={styles.headerTitle}
          subtitleStyle={styles.headerSubtitle}
        />
      </Appbar.Header>

      {loading ? (
        <ActivityIndicator animating={true} size="large" style={{ marginTop: 50 }} />
      ) : (
        <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
          {gpus.map((group, index) => (
            <Surface key={index} style={styles.surface}>
              <List.Section title={group.tier} titleStyle={styles.sectionTitle}>
                {group.items.map((gpu, i) => (
                  <List.Item
                    key={i}
                    title={gpu.name}
                    description={gpu.desc}
                    titleStyle={styles.textWhite}
                    descriptionStyle={styles.textGray}
                    left={() => <Avatar.Icon size={40} icon="memory" />}
                  />
                ))}
              </List.Section>
            </Surface>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1f22',
  },
  header: {
    backgroundColor: '#2a2f33',
  },
  headerTitle: {
    color: '#74c434',
    fontWeight: 'bold',
    fontSize: 20,
  },
  headerSubtitle: {
    color: '#ccc',
    fontSize: 13,
  },
  surface: {
    margin: 10,
    padding: 10,
    backgroundColor: '#2a2f33',
    borderRadius: 8,
  },
  sectionTitle: {
    color: '#74c434',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  textWhite: {
    color: '#ffffff',
  },
  textGray: {
    color: '#cccccc',
  },
});
