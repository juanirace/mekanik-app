import React from "react";
import {
    ImageBackground,
    StyleSheet,
    Text,
    View,
} from "react-native";

export default function Hero() {
  return (
    <ImageBackground
      source={require("../../assets/images/hero.png")}
      style={styles.hero}
      resizeMode="cover"
    >
      <View style={styles.overlay} />

      <View style={styles.content}>
        <Text style={styles.logo}>MEKANIK</Text>

        <Text style={styles.subtitle}>
          TU ASISTENTE MECÁNICO
        </Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  hero: {
    width: "100%",
    height: 520,
    justifyContent: "flex-end",
    borderRadius: 30,
    overflow: "hidden",
    marginBottom: 25,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.45)",
  },

  content: {
    paddingHorizontal: 28,
    paddingBottom: 40,
  },

  logo: {
    color: "#FFF",
    fontSize: 48,
    fontWeight: "900",
    letterSpacing: 1,
  },

  subtitle: {
    color: "#E10600",
    fontSize: 18,
    fontWeight: "700",
    marginTop: 8,
    letterSpacing: 1,
  },
});