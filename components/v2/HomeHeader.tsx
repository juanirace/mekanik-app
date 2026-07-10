import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function HomeHeader() {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>
        MEKANIK
      </Text>

      <Text style={styles.subtitle}>
        Diagnóstico Profesional
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginTop: 25,
    marginBottom: 25,
  },

  logo: {
    color: "#FFFFFF",
    fontSize: 40,
    fontWeight: "900",
    letterSpacing: 3,
  },

  subtitle: {
    color: "#E10600",
    fontSize: 18,
    fontWeight: "600",
    marginTop: 6,
  },
});