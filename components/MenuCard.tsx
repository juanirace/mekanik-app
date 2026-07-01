import { Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity } from "react-native";

type Props = {
  icon: keyof typeof Ionicons.glyphMap;
  titulo: string;
  subtitulo: string;
  onPress?: () => void;
};

export default function MenuCard({
  icon,
  titulo,
  subtitulo,
  onPress,
}: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: "#1A1A1A",
        borderRadius: 22,
        padding: 18,
        width: "48%",
        marginBottom: 15,
        borderWidth: 1,
        borderColor: "#2B2B2B",
      }}
    >
      <Ionicons
        name={icon}
        size={36}
        color="#E10600"
      />

      <Text
        style={{
          color: "white",
          fontSize: 21,
          fontWeight: "700",
          marginTop: 15,
        }}
      >
        {titulo}
      </Text>

      <Text
        style={{
          color: "#9C9C9C",
          marginTop: 8,
          fontSize: 15,
          lineHeight: 21,
        }}
      >
        {subtitulo}
      </Text>
    </TouchableOpacity>
  );
}