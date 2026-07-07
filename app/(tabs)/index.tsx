import { router } from "expo-router";
import { ScrollView, Text, View } from "react-native";

import Hero from "@/components/home/Hero";
import MenuCard from "@/components/MenuCard";
import ProCard from "@/components/ProCard";
import PromoCard from "@/components/PromoCard";
import SearchBar from "@/components/SearchBar";
import { Colors } from "@/constants/colors";
import { Spacing } from "@/constants/spacing";

export default function HomeScreen() {
  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: Colors.background,
      }}
      contentContainerStyle={{
        paddingHorizontal: Spacing.lg,
        paddingTop: Spacing.xl,
        paddingBottom: Spacing.xxl,
      }}
    >
      <Hero />

      <Text
        style={{
          color: Colors.text,
          fontSize: 30,
          fontWeight: "700",
          marginBottom: 5,
        }}
      >
        Hola, Juani 👋
      </Text>

      <Text
        style={{
          color: Colors.textSecondary,
          fontSize: 17,
          marginBottom: 20,
        }}
      >
        ¿Qué vamos a reparar hoy?
      </Text>

      <SearchBar />

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          flexWrap: "wrap",
          marginTop: 25,
        }}
      >
        <MenuCard
          icon="search"
          titulo="Buscar Falla"
          subtitulo="Encuentra soluciones"
          onPress={() => router.push("/buscar")}
        />

        <MenuCard
          icon="car-sport"
          titulo="Diagnóstico"
          subtitulo="Paso a paso"
          onPress={() => router.push("/diagnostico")}
        />

        <MenuCard
          icon="book"
          titulo="Manuales"
          subtitulo="Servicio"
        />

        <MenuCard
          icon="calculator"
          titulo="Calculadoras"
          subtitulo="Compresión"
        />

        <MenuCard
          icon="construct"
          titulo="Herramientas"
          subtitulo="Datos técnicos"
        />

        <MenuCard
          icon="clipboard"
          titulo="Historial"
          subtitulo="Reparaciones"
        />
      </View>

      <View
        style={{
          marginTop: Spacing.xl,
        }}
      >
        <PromoCard />
      </View>

      <View
        style={{
          marginTop: Spacing.lg,
        }}
      >
        <ProCard />
      </View>

      <Text
        style={{
          color: Colors.textMuted,
          textAlign: "center",
          marginTop: Spacing.xl,
          marginBottom: Spacing.lg,
        }}
      >
        MEKANIK • Versión 0.2
      </Text>
    </ScrollView>
  );
}
