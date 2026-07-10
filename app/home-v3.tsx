import React from "react";
import {
  ImageBackground,
  ScrollView,
  StyleSheet,
} from "react-native";

import MenuGrid from "../components/homev3/MenuGrid";
import NewsCard from "../components/homev3/NewsCard";
import SearchBar from "../components/homev3/SearchBar";
import Stats from "../components/homev3/Stats";

export default function HomeV3() {
  return (
    <ImageBackground
      source={require("../assets/images/hero.png")}
      resizeMode="cover"
      style={styles.background}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <SearchBar />

        <Stats />

        <MenuGrid />

        <NewsCard />
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: "#000",
  },

  content: {
    paddingHorizontal: 20,

    // Empieza debajo de la moto
    paddingTop: 560,

    paddingBottom: 80,
  },
});