import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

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
    <Pressable
      onPress={onPress}
      android_ripple={{ color: "#2A2A2A" }}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed,
      ]}
    >
      <View style={styles.iconContainer}>
        <Ionicons
          name={icon}
          size={34}
          color="#E10600"
        />
      </View>

      <Text numberOfLines={2} style={styles.title}>
        {titulo}
      </Text>

      <Text numberOfLines={2} style={styles.subtitle}>
        {subtitulo}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
    backgroundColor: "#1A1A1A",

    borderRadius: 24,

    paddingHorizontal: 20,
    paddingVertical: 22,

    marginBottom: 18,

    borderWidth: 1,
    borderColor: "#2D2D2D",

    minHeight: 190,

    justifyContent: "flex-start",

    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: 6,
    },

    elevation: 5,
  },

  cardPressed: {
    opacity: 0.82,
    transform: [{ scale: 0.98 }],
  },

  iconContainer: {
    marginBottom: 18,
  },

  title: {
    color: "#FFFFFF",

    fontSize: 18,

    fontWeight: "700",

    lineHeight: 24,
  },

  subtitle: {
    marginTop: 10,

    color: "#8F8F8F",

    fontSize: 15,

    lineHeight: 22,
  },
});