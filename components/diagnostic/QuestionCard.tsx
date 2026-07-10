import React from "react";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  question: string;
};

export default function QuestionCard({
  question,
}: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>
          DIAGNÓSTICO
        </Text>
      </View>

      <Text style={styles.question}>
        {question}
      </Text>

      <Text style={styles.tip}>
        Elegí la respuesta que mejor describa la falla.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1A1A1A",

    borderRadius: 20,

    padding: 22,

    borderWidth: 1,

    borderColor: "#2B2B2B",

    marginBottom: 18,
  },

  badge: {
    alignSelf: "flex-start",

    backgroundColor: "#E10600",

    paddingHorizontal: 12,

    paddingVertical: 6,

    borderRadius: 20,

    marginBottom: 16,
  },

  badgeText: {
    color: "white",

    fontSize: 12,

    fontWeight: "700",

    letterSpacing: 1,
  },

  question: {
    color: "white",

    fontSize: 25,

    fontWeight: "700",

    lineHeight: 34,
  },

  tip: {
    color: "#8E8E8E",

    marginTop: 20,

    fontSize: 15,
  },
});