import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, TextInput, View } from "react-native";

export default function SearchBar() {
  return (
    <View style={styles.container}>
      <Ionicons
        name="search"
        size={22}
        color="#E10600"
      />

      <TextInput
        placeholder="Buscar falla, código o síntoma..."
        placeholderTextColor="#6F6F6F"
        style={styles.input}
        returnKeyType="search"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",

    backgroundColor: "#191919",

    borderRadius: 18,

    borderWidth: 1,
    borderColor: "#2D2D2D",

    paddingHorizontal: 18,

    height: 58,

    marginBottom: 22,

    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 4,
    },

    elevation: 4,
  },

  input: {
    flex: 1,

    marginLeft: 14,

    color: "#FFFFFF",

    fontSize: 16,

    fontWeight: "500",

    letterSpacing: 0.2,
  },
});