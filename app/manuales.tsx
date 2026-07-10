import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { manuals } from "../data/models/Honda/Manuals";

export default function ManualesScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.title}>
        Manuales
      </Text>

      <Text style={styles.subtitle}>
        Honda CRF450R
      </Text>

      {manuals.map((manual) => (
        <View
          key={manual.id}
          style={styles.card}
        >
          <Text style={styles.cardTitle}>
            {manual.title}
          </Text>

          <Text style={styles.description}>
            {manual.description}
          </Text>

          <Text style={styles.info}>
            📖 {manual.pages} páginas
          </Text>

          <Text style={styles.info}>
            🌎 {manual.language}
          </Text>

          <Text style={styles.info}>
            💾 {manual.size}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111111",
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  title: {
    color: "white",
    fontSize: 30,
    fontWeight: "700",
    marginTop: 20,
  },

  subtitle: {
    color: "#E10600",
    fontSize: 18,
    marginTop: 8,
    marginBottom: 25,
  },

  card: {
    backgroundColor: "#1A1A1A",
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#2B2B2B",
  },

  cardTitle: {
    color: "white",
    fontSize: 21,
    fontWeight: "700",
    marginBottom: 10,
  },

  description: {
    color: "#AAAAAA",
    fontSize: 15,
    marginBottom: 14,
  },

  info: {
    color: "#FFFFFF",
    fontSize: 15,
    marginBottom: 4,
  },
});