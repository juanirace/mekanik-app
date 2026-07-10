import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

type Props = {
  title: string;
  onPress: () => void;
};

export default function AnswerButton({
  title,
  onPress,
}: Props) {
  return (
    <TouchableOpacity
      style={styles.button}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <Text style={styles.text}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#1A1A1A",
    borderRadius: 18,
    paddingVertical: 18,
    alignItems: "center",
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#2B2B2B",
  },

  text: {
    color: "white",
    fontSize: 20,
    fontWeight: "700",
  },
});