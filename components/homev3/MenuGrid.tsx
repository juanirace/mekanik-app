import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import {
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";

const menus = [
  {
    icon: "search",
    title: "Buscar Falla",
    subtitle: "Encuentra la solución",
    route: "/buscar",
  },
  {
    icon: "pulse",
    title: "Diagnóstico",
    subtitle: "Paso a paso",
    route: "/diagnostico",
  },
  {
    icon: "book",
    title: "Manuales",
    subtitle: "Servicio",
    route: "/manuales",
  },
  {
    icon: "calculator",
    title: "Calculadoras",
    subtitle: "Motores",
    route: "/calculadoras",
  },
  {
    icon: "construct",
    title: "Herramientas",
    subtitle: "Datos técnicos",
    route: "/herramientas",
  },
  {
    icon: "clipboard",
    title: "Historial",
    subtitle: "Reparaciones",
    route: "/historial",
  },
];

export default function MenuGrid() {
  return (
    <View style={styles.grid}>
      {menus.map((item, index) => (
        <Pressable
          key={index}
          style={({ pressed }) => [
            styles.card,
            pressed && styles.cardPressed,
          ]}
          onPress={() => router.push(item.route as any)}
        >
          <View style={styles.iconContainer}>
            <Ionicons
              name={item.icon as any}
              size={32}
              color="#E10600"
            />
          </View>

          <Text style={styles.title}>
            {item.title}
          </Text>

          <Text style={styles.subtitle}>
            {item.subtitle}
          </Text>

          <Ionicons
            name="arrow-forward"
            size={18}
            color="#E10600"
            style={styles.arrow}
          />
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 26,
  },

  card: {
    width: "48%",
    backgroundColor: "rgba(18,18,18,0.92)",

    borderRadius: 22,

    padding: 18,

    marginBottom: 16,

    borderWidth: 1,
    borderColor: "#2C2C2C",

    shadowColor: "#000",
    shadowOpacity: 0.45,
    shadowRadius: 15,
    shadowOffset: {
      width: 0,
      height: 8,
    },

    elevation: 8,
  },

  cardPressed: {
    transform: [
      {
        scale: 0.97,
      },
    ],
  },

  iconContainer: {
    width: 52,
    height: 52,

    borderRadius: 16,

    backgroundColor: "#220000",

    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "800",
    marginTop: 16,
  },

  subtitle: {
    color: "#A5A5A5",
    fontSize: 13,
    marginTop: 6,
  },

  arrow: {
    position: "absolute",
    right: 16,
    bottom: 16,
  },
});