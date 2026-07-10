import React from "react";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  engine: string;
  injection: string;
  cooling: string;
  transmission: string;
};

export default function QuickSpecs({
  engine,
  injection,
  cooling,
  transmission,
}: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.value}>{engine}</Text>
        <Text style={styles.label}>Motor</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.value}>{injection}</Text>
        <Text style={styles.label}>Inyección</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.value}>{cooling}</Text>
        <Text style={styles.label}>Refrigeración</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.value}>{transmission}</Text>
        <Text style={styles.label}>Caja</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 28,
  },

  card: {
    width: "48%",
    backgroundColor: "#1A1A1A",
    borderRadius: 18,
    padding: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#2B2B2B",
  },

  value: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },

  label: {
    color: "#8E8E8E",
    marginTop: 8,
    fontSize: 14,
  },
});