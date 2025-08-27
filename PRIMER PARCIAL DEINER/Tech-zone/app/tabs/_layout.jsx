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
          paddingTop: 20,
          paddingBottom: 60,
          backgroundColor: "#1a1f22",
          borderTopColor: "#333",
        },
      }}
    >
      <Tabs.Screen
        name="menu"
        options={{
          title: "Menús",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="view-dashboard" size={size ?? 80} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="usuario"
        options={{
          title: "Usuario",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="account" size={size ?? 28} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="configuracion"
        options={{
          title: "Configuración",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="cog" size={size ?? 28} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="logout"
        options={{
          title: "Cerrar sesión",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="logout" size={size ?? 28} color={color} />
          ),
        }}
      />


    </Tabs>
  );
}
