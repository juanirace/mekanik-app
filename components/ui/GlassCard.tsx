import React from "react";
import { Pressable, StyleSheet, ViewStyle } from "react-native";

type Props = {
  children: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle | ViewStyle[];
};

export default function GlassCard({
  children,
  onPress,
  style,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.pressed,
        style,
      ]}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "rgba(18,18,18,0.88)",

    borderRadius: 22,

    borderWidth: 1,

    borderColor: "rgba(255,255,255,0.08)",

    padding: 18,

    shadowColor: "#000",

    shadowOpacity: 0.45,

    shadowRadius: 18,

    shadowOffset: {
      width: 0,
      height: 8,
    },

    elevation: 10,
  },

  pressed: {
    transform: [
      {
        scale: 0.98,
      },
    ],
  },
});