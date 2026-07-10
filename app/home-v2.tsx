import React from "react";
import { ScrollView, StyleSheet } from "react-native";

import HomeHeader from "../components/v2/HomeHeader";
import HomeHero from "../components/v2/HomeHero";
import HomeMenu from "../components/v2/HomeMenu";

export default function HomeV2() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <HomeHeader />

      <HomeHero />

      <HomeMenu />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B0B0D",
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },
});