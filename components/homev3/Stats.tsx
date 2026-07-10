import React from "react";
import { StyleSheet, Text, View } from "react-native";

function Item({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <View style={styles.item}>
      <Text style={styles.value}>
        {value}
      </Text>

      <Text style={styles.label}>
        {label}
      </Text>
    </View>
  );
}

export default function Stats() {
  return (
    <View style={styles.container}>
      <Item value="5.382" label="Fallas" />
      <Item value="124" label="Modelos" />
      <Item value="31" label="Marcas" />
      <Item value="250+" label="Herramientas" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 18,
    backgroundColor: "#141416",
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#2A2A2A",
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 22,
  },

  item: {
    alignItems: "center",
  },

  value: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "800",
  },

  label: {
    color: "#8B8B8B",
    marginTop: 6,
    fontSize: 13,
  },
});