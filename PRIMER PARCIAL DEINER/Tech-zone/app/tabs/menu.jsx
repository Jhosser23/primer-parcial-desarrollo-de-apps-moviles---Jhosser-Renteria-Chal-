import React from 'react';
import { View, ScrollView, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, Searchbar } from 'react-native-paper';
import { useRouter } from 'expo-router';

export default function Menu() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = React.useState('');

  const menuItems = [
    {
      title: 'Calculadora PSU',
      description: 'Calcula el consumo de tu fuente de poder.',
      image: require('./../../assets/fuente.png'),
      route: '../menus/fuente',
    },
    {
      title: 'Cuello de botella',
      description: 'Calcula el cuello de botella de tu PC.',
      image: require('./../../assets/computador.png'),
      route: '../menus/cuello',
    },
    {
      title: 'Tarjetas gráficas',
      description: 'Listado de tarjetas gráficas.',
      image: require('./../../assets/grafica.png'),
      route: '../menus/ListaGPUs',
    },
    {
      title: 'Procesadores',
      description: 'Listado de procesadores.',
      image: require('./../../assets/procesador.png'),
      route: '../menus/ListaCPUs',
    },

    {
      title: 'Autor',
      description: 'Jhosser Renteria Desarrollador de Tech-Zone',
      image: require('../../assets/logojr.jpg'),
      route: '../menus/autor',
    },
  ];

  const highlightText = (text, query) => {
    if (!query) return <Text style={styles.title}>{text}</Text>;
    const parts = text.split(new RegExp(`(${query})`, 'gi'));
    return (
      <Text style={styles.title}>
        {parts.map((part, i) =>
          part.toLowerCase() === query.toLowerCase() ? (
            <Text key={i} style={styles.highlight}>{part}</Text>
          ) : (
            part
          )
        )}
      </Text>
    );
  };

  const highlightDescription = (text, query) => {
    if (!query) return <Text style={styles.description}>{text}</Text>;
    const parts = text.split(new RegExp(`(${query})`, 'gi'));
    return (
      <Text style={styles.description}>
        {parts.map((part, i) =>
          part.toLowerCase() === query.toLowerCase() ? (
            <Text key={i} style={styles.highlight}>{part}</Text>
          ) : (
            part
          )
        )}
      </Text>
    );
  };

  const filteredItems = menuItems.filter(item =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.headerText}>MENÚS DISPONIBLES</Text>
        <Image source={require('../../assets/logojr.jpg')} style={styles.headerLogo} />
      </View>

      <Searchbar
        placeholder="Búsqueda"
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchbar}
      />

      {filteredItems.length > 0 ? (
        filteredItems.map((item, index) => (
          <View key={index} style={styles.item}>
            <TouchableOpacity onPress={() => router.push(item.route)} style={styles.card}>
              <Image source={item.image} style={styles.cardImage} />
            </TouchableOpacity>
            <View style={styles.textContainer}>
              {highlightText(item.title, searchQuery)}
              {highlightDescription(item.description, searchQuery)}
            </View>
          </View>
        ))
      ) : (
        <Text style={styles.noResults}>No se encontraron resultados.</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#1a1f22',
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerText: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#e7e7e7ff',
    textAlign: 'left',
  },
  headerLogo: {
    width: 110,
    height: 100,
    resizeMode: 'contain',
  },
  searchbar: {
    marginBottom: 20,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  card: {
    width: 100,
    height: 100,
    backgroundColor: '#74c434',
    borderRadius: 10,
    elevation: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardImage: {
    width: 80,
    height: 80,
    resizeMode: 'contain',
  },
  textContainer: {
    flex: 1,
    paddingLeft: 15,
  },
  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  description: {
    fontSize: 16,
    color: '#74c434',
  },
  highlight: {
    backgroundColor: '#ffff00',
    color: '#000',
  },
  noResults: {
    fontSize: 18,
    color: '#ffffff',
    textAlign: 'center',
    marginTop: 20,
  },
});
