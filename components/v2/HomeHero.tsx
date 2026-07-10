import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function HomeHero() {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>MEKANIK</Text>

      <Text style={styles.subtitle}>
        Diagnóstico Profesional
      </Text>

      <View style={styles.placeholder}>
        <Text style={styles.placeholderText}>
          HONDA CRF450R
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginTop: 25,
    marginBottom: 30,
  },

  logo: {
    color: "#fff",
    fontSize: 42,
    fontWeight: "900",
    letterSpacing: 3,
  },

  subtitle: {
    color: "#E10600",
    marginTop: 6,
    fontSize: 18,
    marginBottom: 15,
  },

  placeholder: {
    width: 360,
    height: 210,
    backgroundColor: "#1A1A1A",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#333",
  },

  placeholderText: {
    color: "#666",
    fontSize: 20,
    fontWeight: "700",
  },
});