import React from "react";
import { StyleSheet, Text } from "react-native";

type Props = {
  title: string;
};

export default function SectionTitle({
  title,
}: Props) {
  return (
    <Text style={styles.title}>
      {title}
    </Text>
  );
}

const styles = StyleSheet.create({
  title: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "800",
    marginTop: 35,
    marginBottom: 18,
    letterSpacing: 0.5,
  },
});