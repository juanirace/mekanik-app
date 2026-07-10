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

const HERO_ASPECT = 0.58;
const MIN_HERO_HEIGHT = 230;
const MAX_HERO_HEIGHT = 360;

export default function Hero() {
  const { width } = useWindowDimensions();

  const heroHeight = Math.min(
    MAX_HERO_HEIGHT,
    Math.max(MIN_HERO_HEIGHT, Math.round(width * HERO_ASPECT))
  );

  return (
    <View style={[styles.container, { height: heroHeight }]}>
      <Image
        source={require("@/assets/images/hero.png")}
        style={styles.image}
        contentFit="cover"
        contentPosition="top"
        transition={250}
      />

      <View style={styles.overlayTop} />
      <View style={styles.overlayBottom} />

      <View style={styles.content}>
        <Text style={styles.logo}>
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
    overflow: "hidden",
    borderRadius: Radius.xl,
    backgroundColor: Colors.background,
    marginBottom: Spacing.xl,
  },

  image: {
    ...StyleSheet.absoluteFillObject,
    width: "100%",
    height: "100%",
  },

  overlayTop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.02)",
  },

  overlayBottom: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: "34%",
    backgroundColor: "rgba(0,0,0,0.58)",
  },

  content: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
  },

  logo: {
    color: Colors.text,
    fontSize: Typography.title + 4,
    fontWeight: "800",
    letterSpacing: 2.2,
    textTransform: "uppercase",

    textShadowColor: "rgba(0,0,0,0.85)",
    textShadowOffset: {
      width: 0,
      height: 2,
    },
    textShadowRadius: 6,
  },

  subtitle: {
    marginTop: 6,

    color: Colors.primary,

    fontSize: Typography.body,

    fontWeight: "500",

    letterSpacing: 0.4,

    textAlign: "center",

    textShadowColor: "rgba(0,0,0,0.75)",
    textShadowOffset: {
      width: 0,
      height: 1,
    },
    textShadowRadius: 5,
  },
});