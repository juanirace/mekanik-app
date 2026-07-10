import React from "react";
import {
    StyleSheet,
    Text,
    TouchableOpacity,
} from "react-native";

type Props = {
  title: string;
  onPress?: () => void;
};

export default function SymptomCard({
  title,
  onPress,
}: Props) {
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={onPress}
    >
      <Text style={styles.text}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1A1A1A",

    borderRadius: 20,

    paddingVertical: 18,

    paddingHorizontal: 20,

    marginBottom: 15,

    borderWidth: 1,

    borderColor: "#2B2B2B",
  },

  text: {
    color: "#FFFFFF",

    fontSize: 19,

    fontWeight: "600",
  },
});