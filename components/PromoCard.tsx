import { Text, View } from "react-native";

export default function PromoCard() {
  return (
    <View
      style={{
        backgroundColor: "#E10600",
        borderRadius: 22,
        padding: 22,
      }}
    >
      <Text
        style={{
          color: "white",
          fontSize: 24,
          fontWeight: "bold",
        }}
      >
        🔥 Diagnóstico Inteligente
      </Text>

      <Text
        style={{
          color: "white",
          marginTop: 10,
          fontSize: 16,
          lineHeight: 24,
        }}
      >
        Encontrá una falla en segundos usando la base de datos de MEKANIK.
      </Text>
    </View>
  );
}