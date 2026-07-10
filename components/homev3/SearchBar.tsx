import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TextInput, View } from "react-native";

export default function SearchBar() {
  return (
    <View style={styles.container}>
      <Ionicons
        name="search"
        size={26}
        color="#E10600"
      />

      <TextInput
        placeholder="Buscar una falla, síntoma o código..."
        placeholderTextColor="#777"
        style={styles.input}
      />

      <Ionicons
        name="options-outline"
        size={24}
        color="#E10600"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 64,
    backgroundColor: "#141416",
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#2A2A2A",
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
  },

  input: {
    flex: 1,
    color: "#FFF",
    marginHorizontal: 15,
    fontSize: 17,
  },
});