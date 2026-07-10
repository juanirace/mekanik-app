import React from "react";
import { ScrollView, StyleSheet } from "react-native";

import Header from "../components/homev3/Header";

export default function HomeV3() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Header />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#090909",
  },
  content: {
    padding: 20,
  },
});