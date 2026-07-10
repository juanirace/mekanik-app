import React from "react";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  brand: string;
  model: string;
  year: string;
};

export default function ModelHeader({
  brand,
  model,
  year,
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.model}>
        {model}
      </Text>

      <Text style={styles.brand}>
        {brand}
      </Text>

      <View style={styles.badge}>
        <Text style={styles.year}>
          {year}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginBottom: 28,
    marginTop: 10,
  },

  model: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "800",
  },

  brand: {
    color: "#E10600",
    fontSize: 20,
    marginTop: 6,
  },

  badge: {
    marginTop: 14,
    backgroundColor: "#222",
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 30,
  },

  year: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "700",
  },
});