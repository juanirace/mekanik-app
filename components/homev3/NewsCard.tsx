import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function NewsCard() {
  return (
    <View style={styles.container}>
      <Text style={styles.badge}>NOVEDADES</Text>

      <Text style={styles.title}>
        Nuevos manuales Honda 2026 disponibles
      </Text>

      <Text style={styles.description}>
        Ya podés consultar los nuevos datos técnicos y
        especificaciones oficiales directamente desde MEKANIK.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 28,
    backgroundColor: "#171717",
    borderRadius: 24,
    padding: 22,
    borderWidth: 1,
    borderColor: "#282828",
  },

  badge: {
    color: "#E10600",
    fontSize: 13,
    fontWeight: "800",
    letterSpacing: 1,
  },

  title: {
    color: "#FFF",
    fontSize: 22,
    fontWeight: "800",
    marginTop: 10,
    lineHeight: 28,
  },

  description: {
    color: "#A0A0A0",
    fontSize: 15,
    lineHeight: 22,
    marginTop: 12,
  },
});