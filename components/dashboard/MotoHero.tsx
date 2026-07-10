import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

export default function MotoHero() {
  return (
    <View style={styles.container}>
      <Text style={styles.brand}>
        HONDA
      </Text>

      <Text style={styles.model}>
        CRF450R
      </Text>

      <Image
        source={require("../../assets/images/crf450r.png")}
        style={styles.image}
        resizeMode="contain"
      />

      <View style={styles.year}>
        <Text style={styles.yearText}>
          2023
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginTop: 20,
    marginBottom: 30,
  },

  brand: {
    color: "#888888",
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 4,
  },

  model: {
    color: "#FFFFFF",
    fontSize: 38,
    fontWeight: "900",
    marginTop: 5,
  },

  image: {
    width: 340,
    height: 200,
    marginVertical: 15,
  },

  year: {
    backgroundColor: "#1E1E1E",
    borderRadius: 30,
    paddingHorizontal: 24,
    paddingVertical: 8,
  },

  yearText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});