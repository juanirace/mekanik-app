import { Ionicons } from "@expo/vector-icons";
import { TextInput, View } from "react-native";

export default function SearchBar() {
  return (
    <View
      style={{
        backgroundColor: "#1A1A1A",
        borderRadius: 20,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 18,
        paddingVertical: 14,
        marginBottom: 25,
        borderWidth: 1,
        borderColor: "#2B2B2B",
      }}
    >
      <Ionicons
        name="search"
        size={24}
        color="#E10600"
      />

      <TextInput
        placeholder="Buscar falla, código o síntoma..."
        placeholderTextColor="#777"
        style={{
          flex: 1,
          color: "white",
          fontSize: 17,
          marginLeft: 12,
        }}
      />
    </View>
  );
}