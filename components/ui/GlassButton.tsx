import React from "react";
import {
    Pressable,
    StyleSheet,
    Text,
} from "react-native";

type Props = {
  title: string;
  onPress?: () => void;
};

export default function GlassButton({
  title,
  onPress,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
      ]}
    >
      <Text style={styles.text}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 58,

    backgroundColor: "#E10600",

    borderRadius: 18,

    justifyContent: "center",

    alignItems: "center",

    marginTop: 20,

    shadowColor: "#E10600",

    shadowOpacity: 0.35,

    shadowRadius: 12,

    shadowOffset: {
      width: 0,
      height: 5,
    },

    elevation: 8,
  },

  pressed: {
    transform: [
      {
        scale: 0.97,
      },
    ],
  },

  text: {
    color: "#FFF",

    fontSize: 17,

    fontWeight: "800",

    letterSpacing: 0.5,
  },
});