import { router } from "expo-router";
import { ScrollView, Text, View } from "react-native";

import Header from "../../components/Header";
import MenuCard from "../../components/MenuCard";
import ProCard from "../../components/ProCard";
import PromoCard from "../../components/PromoCard";
import SearchBar from "../../components/SearchBar";

export default function HomeScreen() {
  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: "#111111",
      }}
      contentContainerStyle={{
        padding: 20,
        paddingTop: 30,
        paddingBottom: 40,
      }}
    >
      <Header />

      <Text
        style={{
          color: "white",
          fontSize: 30,
          fontWeight: "700",
          marginBottom: 5,
        }}
      >
        Hola, Juani 👋
      </Text>

      <Text
        style={{
          color: "#999",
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
          marginTop: 30,
        }}
      >
        <PromoCard />
      </View>

      <View
        style={{
          marginTop: 20,
        }}
      >
        <ProCard />
      </View>

      <Text
        style={{
          color: "#555",
          textAlign: "center",
          marginTop: 30,
          marginBottom: 20,
        }}
      >
        MEKANIK • Versión 0.2
      </Text>
    </ScrollView>
  );
}