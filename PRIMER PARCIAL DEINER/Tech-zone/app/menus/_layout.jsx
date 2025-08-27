import { Tabs } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: "#74c434",
        tabBarInactiveTintColor: "#ccc",
        tabBarStyle: {
          backgroundColor: "#1a1f22",
          borderTopColor: "#333",
        },
      }}
    >
      {/* Dirección al menú */}
      <Tabs.Screen
        name="direccionador"
        options={{
          title: "Menú",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="arrow-left"
              size={size ?? 28}
              color={color}
            />
          ),
        }}
      />

      {/* Home: ocultamos el tab bar */}
      <Tabs.Screen
        name="home"
        options={{
          href: null,
          tabBarStyle: { display: "none" }, // 👈 Oculta la barra solo en Home
        }}
      />

      {/* Las demás pantallas no muestran ícono en tab bar */}
      <Tabs.Screen name="autor" options={{ href: null }} />
      <Tabs.Screen name="cuello" options={{ href: null }} />
      <Tabs.Screen name="fuente" options={{ href: null }} />
      <Tabs.Screen name="ListaCPUs" options={{ href: null }} />
      <Tabs.Screen name="ListaGPUs" options={{ href: null }} />
    </Tabs>
  );
}
