import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from "react-native";

export default function SearchBar() {
  return (
    <Pressable style={styles.container}>
      <Ionicons
        name="search"
        size={24}
        color="#E10600"
      />

      <TextInput
        placeholder="Buscar falla, síntoma o código..."
        placeholderTextColor="#8B8B8B"
        style={styles.input}
      />

      <View style={styles.filterButton}>
        <Ionicons
          name="options-outline"
          size={20}
          color="#FFFFFF"
        />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 64,

    backgroundColor: "rgba(15,15,15,0.88)",

    borderRadius: 22,

    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",

    flexDirection: "row",
    alignItems: "center",

    paddingHorizontal: 18,

    marginTop: 12,

    shadowColor: "#000",
    shadowOpacity: 0.45,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 8,
    },

    elevation: 10,
  },

  input: {
    flex: 1,

    color: "#FFF",

    fontSize: 16,

    marginHorizontal: 14,
  },

  filterButton: {
    width: 42,
    height: 42,

    borderRadius: 14,

    backgroundColor: "#E10600",

    justifyContent: "center",
    alignItems: "center",
  },
});