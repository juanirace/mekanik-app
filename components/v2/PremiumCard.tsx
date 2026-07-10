import React from "react";
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

type Props = {
  title: string;
  subtitle: string;
  color: string;
  onPress?: () => void;
};

export default function PremiumCard({
  title,
  subtitle,
  color,
  onPress,
}: Props) {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      style={styles.card}
      onPress={onPress}
    >
      <View
        style={[
          styles.accent,
          { backgroundColor: color },
        ]}
      />

      <View style={styles.content}>
        <Text style={styles.title}>
          {title}
        </Text>

        <Text style={styles.subtitle}>
          {subtitle}
        </Text>
      </View>

      <Text style={styles.arrow}>
        →
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#18191D",
    borderRadius: 22,
    padding: 20,
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#2A2D33",
  },

  accent: {
    width: 6,
    height: 60,
    borderRadius: 10,
    marginRight: 18,
  },

  content: {
    flex: 1,
  },

  title: {
    color: "#FFF",
    fontSize: 20,
    fontWeight: "800",
  },

  subtitle: {
    color: "#8D939D",
    marginTop: 5,
    fontSize: 14,
  },

  arrow: {
    color: "#777",
    fontSize: 28,
  },
});