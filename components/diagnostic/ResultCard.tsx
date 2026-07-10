import React from "react";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  title: string;
  solution: string;
};

export default function ResultCard({
  title,
  solution,
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {title}
      </Text>

      <Text style={styles.solution}>
        {solution}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#1A1A1A",
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: "#2B2B2B",
  },

  title: {
    color: "#E10600",
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 12,
  },

  solution: {
    color: "white",
    fontSize: 17,
    lineHeight: 28,
  },
});