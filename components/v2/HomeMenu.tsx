import { router } from "expo-router";
import React from "react";
import { View } from "react-native";

import PremiumCard from "./PremiumCard";
import SectionTitle from "./SectionTitle";

export default function HomeMenu() {
  return (
    <View>
      <SectionTitle title="Acciones rápidas" />

      <PremiumCard
        title="Diagnóstico"
        subtitle="Diagnóstico inteligente paso a paso"
        color="#E10600"
        onPress={() => router.push("/diagnostico")}
      />

      <PremiumCard
        title="Manuales"
        subtitle="Biblioteca técnica"
        color="#1976D2"
        onPress={() => router.push("/manuales")}
      />

      <PremiumCard
        title="Buscar fallas"
        subtitle="Síntomas y soluciones"
        color="#FF9800"
        onPress={() => router.push("/buscar")}
      />

      <SectionTitle title="Herramientas" />

      <PremiumCard
        title="Torque"
        subtitle="Pares de apriete"
        color="#43A047"
      />

      <PremiumCard
        title="IA Mecánica"
        subtitle="Asistente técnico"
        color="#7B1FA2"
      />
    </View>
  );
}