import React from "react";
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

type Props = {
  emoji: string;
  title: string;
  subtitle: string;
  color: string;
  onPress?: () => void;
};

export default function ActionCard({
  emoji,
  title,
  subtitle,
  color,
  onPress,
}: Props) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      style={styles.card}
      onPress={onPress}
    >
      <View
        style={[
          styles.icon,
          { backgroundColor: color },
        ]}
      >
        <Text style={styles.emoji}>
          {emoji}
        </Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.title}>
          {title}
        </Text>

        <Text style={styles.subtitle}>
          {subtitle}
        </Text>
      </View>

      <Text style={styles.arrow}>
        ›
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#18191D",
    borderRadius: 22,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#2B2D33",
  },

  icon: {
    width: 58,
    height: 58,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },

  emoji: {
    fontSize: 28,
  },

  info: {
    flex: 1,
    marginLeft: 18,
  },

  title: {
    color: "white",
    fontSize: 20,
    fontWeight: "700",
  },

  subtitle: {
    color: "#8F939C",
    marginTop: 4,
    fontSize: 14,
  },

  arrow: {
    color: "#666",
    fontSize: 32,
    fontWeight: "300",
  },
});