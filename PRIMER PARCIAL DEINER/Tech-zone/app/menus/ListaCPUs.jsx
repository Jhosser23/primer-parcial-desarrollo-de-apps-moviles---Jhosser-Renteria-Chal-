import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Appbar, List, Avatar, ActivityIndicator, Surface } from 'react-native-paper';

export default function ListaCPUs() {
  const [loading, setLoading] = useState(true);
  const [cpus, setCpus] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      setCpus([
        {
          tier: 'Gama Alta',
          items: [
            { name: 'Intel Core i9-14900K', desc: 'Máximo rendimiento para gaming y creación.' },
            { name: 'AMD Ryzen 9 7950X3D', desc: 'Ideal para tareas exigentes y juegos pesados.' },
            { name: 'Intel Core i7-14700K', desc: 'Potente y eficiente para multitarea.' },
            { name: 'AMD Ryzen 9 7900X', desc: 'Gran rendimiento en productividad y gaming.' },
            { name: 'Intel Core i9-13900KS', desc: 'Edición especial con frecuencias extremas.' },
          ],
        },
        {
          tier: 'Gama Media',
          items: [
            { name: 'AMD Ryzen 7 7700X', desc: 'Excelente para 1440p y edición de contenido.' },
            { name: 'Intel Core i5-13600K', desc: 'Gran relación calidad-precio para gamers.' },
            { name: 'AMD Ryzen 5 7600', desc: 'Ideal para gaming en 1080p.' },
            { name: 'Intel Core i5-12400F', desc: 'Rendimiento sólido sin gráficos integrados.' },
            { name: 'AMD Ryzen 5 5600X', desc: 'Popular entre entusiastas de gama media.' },
          ],
        },
        {
          tier: 'Gama Baja',
          items: [
            { name: 'Intel Core i3-12100F', desc: 'Perfecto para tareas básicas y gaming ligero.' },
            { name: 'AMD Ryzen 3 4100', desc: 'Alternativa económica para PCs de entrada.' },
            { name: 'Intel Pentium Gold G7400', desc: 'Para ofimática y navegación web.' },
            { name: 'AMD Athlon 3000G', desc: 'Procesador básico con gráficos integrados.' },
            { name: 'Intel Celeron G5925', desc: 'Suficiente para tareas muy ligeras.' },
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
          title="Lista de CPUs calidad precio en el mercado"
          subtitle="Calidad - Precio 2025"
          titleStyle={styles.headerTitle}
          subtitleStyle={styles.headerSubtitle}
        />
      </Appbar.Header>

      {loading ? (
        <ActivityIndicator animating={true} size="large" style={{ marginTop: 50 }} />
      ) : (
        <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
          {cpus.map((group, index) => (
            <Surface key={index} style={styles.surface}>
              <List.Section title={group.tier} titleStyle={styles.sectionTitle}>
                {group.items.map((cpu, i) => (
                  <List.Item
                    key={i}
                    title={cpu.name}
                    description={cpu.desc}
                    titleStyle={styles.textWhite}
                    descriptionStyle={styles.textGray}
                    left={() => <Avatar.Icon size={40} icon="chip" />}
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
