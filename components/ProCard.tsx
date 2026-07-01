import { Text, TouchableOpacity } from "react-native";

export default function ProCard() {
  return (
    <TouchableOpacity
      style={{
        backgroundColor: "#1C1C1C",
        borderRadius: 22,
        padding: 22,
        borderWidth: 1,
        borderColor: "#333",
      }}
    >
      <Text
        style={{
          color: "#FFD700",
          fontSize: 22,
          fontWeight: "bold",
        }}
      >
        ⭐ MEKANIK PRO
      </Text>

      <Text
        style={{
          color: "#BBBBBB",
          marginTop: 10,
          fontSize: 16,
          lineHeight: 24,
        }}
      >
        Desbloqueá manuales completos, diagnósticos guiados y herramientas exclusivas.
      </Text>
    </TouchableOpacity>
  );
}