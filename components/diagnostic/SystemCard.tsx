import React from "react";
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

type Props = {
  icon: string;
  title: string;
  subtitle: string;
  onPress?: () => void;
};

export default function SystemCard({
  icon,
  title,
  subtitle,
  onPress,
}: Props) {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      style={styles.card}
      onPress={onPress}
    >
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>
          {icon}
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
    backgroundColor: "#1A1A1A",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#2B2B2B",

    padding: 18,

    marginBottom: 14,

    flexDirection: "row",

    alignItems: "center",
  },

  iconContainer: {
    width: 52,
    height: 52,

    borderRadius: 16,

    backgroundColor: "#242424",

    alignItems: "center",

    justifyContent: "center",

    marginRight: 16,
  },

  icon: {
    fontSize: 26,
  },

  info: {
    flex: 1,
  },

  title: {
    color: "white",
    fontSize: 20,
    fontWeight: "700",
  },

  subtitle: {
    color: "#909090",
    fontSize: 14,
    marginTop: 5,
  },

  arrow: {
    color: "#E10600",
    fontSize: 32,
    fontWeight: "700",
  },
});