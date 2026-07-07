import { Image } from "expo-image";
import {
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";

import { Colors } from "@/constants/colors";
import { Radius } from "@/constants/radius";
import { Spacing } from "@/constants/spacing";
import { Typography } from "@/constants/typography";

/** Proporción ajustada para enmarcar la moto (~65% del área visible). */
const HERO_ASPECT = 0.5;
const MIN_HERO_HEIGHT = 210;
const MAX_HERO_HEIGHT = 320;

export default function Hero() {
  const { width } = useWindowDimensions();

  const heroHeight = Math.min(
    MAX_HERO_HEIGHT,
    Math.max(MIN_HERO_HEIGHT, Math.round(width * HERO_ASPECT)),
  );

  return (
    <View style={[styles.container, { height: heroHeight }]}>
      <Image
        source={require("@/assets/images/hero.png")}
        style={styles.image}
        contentFit="cover"
        contentPosition="top"
        transition={200}
        accessibilityIgnoresInvertColors
      />

      <View style={styles.overlayVeil} pointerEvents="none" />
      <View style={styles.overlayFade} pointerEvents="none" />
      <View style={styles.overlayScrim} pointerEvents="none" />

      <View style={styles.content}>
        <Text style={styles.logo} accessibilityRole="header">
          MEKANIK
        </Text>

        <Text style={styles.subtitle}>
          Herramienta profesional para mecánicos
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    borderRadius: Radius.lg,
    overflow: "hidden",
    marginBottom: Spacing.lg,
    backgroundColor: Colors.background,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  image: {
    ...StyleSheet.absoluteFillObject,
    width: "100%",
    height: "100%",
  },
  overlayVeil: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(11, 11, 11, 0.06)",
  },
  overlayFade: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: "22%",
    height: "18%",
    backgroundColor: "rgba(11, 11, 11, 0.14)",
  },
  overlayScrim: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: "28%",
    backgroundColor: "rgba(11, 11, 11, 0.58)",
  },
  content: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
  },
  logo: {
    color: Colors.text,
    fontSize: Typography.title,
    fontWeight: "700",
    letterSpacing: 4,
    textTransform: "uppercase",
    textShadowColor: "rgba(0, 0, 0, 0.9)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 10,
  },
  subtitle: {
    color: Colors.primary,
    fontSize: Typography.body,
    fontWeight: "600",
    letterSpacing: 0.3,
    textAlign: "center",
    marginTop: Spacing.xs,
    maxWidth: 300,
    textShadowColor: "rgba(0, 0, 0, 0.75)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 6,
  },
});
