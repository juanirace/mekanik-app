import React, { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
} from "react-native";

import { Picker } from "@react-native-picker/picker";

import DiagnosticEngine from "../components/diagnostic/DiagnosticEngine";
import SymptomCard from "../components/diagnostic/SymptomCard";
import SystemCard from "../components/diagnostic/SystemCard";

import ModelHeader from "../components/model/ModelHeader";
import { motos } from "../data/motos";

type Step =
  | "bike"
  | "system"
  | "symptom"
  | "diagnostic";

const systems = [
  {
    id: "motor",
    icon: "🏍",
    title: "Motor",
    subtitle: "Compresión • Pistón • Válvulas",
  },
  {
    id: "encendido",
    icon: "⚡",
    title: "Encendido",
    subtitle: "Bujía • Bobina • ECU",
  },
  {
    id: "inyeccion",
    icon: "⛽",
    title: "Inyección",
    subtitle: "Inyector • Sensores • Bomba",
  },
  {
    id: "refrigeracion",
    icon: "🌡",
    title: "Refrigeración",
    subtitle: "Radiador • Termostato",
  },
  {
    id: "transmision",
    icon: "⚙",
    title: "Transmisión",
    subtitle: "Caja • Embrague",
  },
  {
    id: "suspension",
    icon: "🛞",
    title: "Suspensión",
    subtitle: "Horquilla • Amortiguador",
  },
];

export default function DiagnosticoScreen() {
  const [step, setStep] = useState<Step>("bike");

  const [marca, setMarca] = useState("Honda");
  const [modelo, setModelo] = useState("CRF450R");
  const [anio, setAnio] = useState("2023");
const [system, setSystem] = useState("");
 const datosMarca = motos[
  marca as keyof typeof motos
] as Record<string, string[]>;

const modelos = Object.keys(datosMarca);

const anios = datosMarca[modelo] ?? [];

  if (step === "diagnostic") {
    return (
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      >
        <TouchableOpacity
          onPress={() => setStep("symptom")}
          style={styles.backButton}
        >
          <Text style={styles.backText}>
            ← Volver
          </Text>
        </TouchableOpacity>

        <DiagnosticEngine />
      </ScrollView>
    );
  }

  if (step === "symptom") {
    return (
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      >
        <TouchableOpacity
          onPress={() => setStep("system")}
          style={styles.backButton}
        >
          <Text style={styles.backText}>
            ← Volver
          </Text>
        </TouchableOpacity>

        <Text style={styles.title}>
          {system}
        </Text>

        <Text style={styles.subtitle}>
          Seleccioná el síntoma
        </Text>

        <SymptomCard
          title="🔴 No arranca"
          onPress={() => setStep("diagnostic")}
        />

        <SymptomCard title="⚡ No tiene chispa" />

        <SymptomCard title="⛽ No llega combustible" />

        <SymptomCard title="🌡 Se calienta" />

        <SymptomCard title="🔧 Hace ruido" />

        <SymptomCard title="💨 Pierde potencia" />
      </ScrollView>
    );
  }

  if (step === "system") {
    return (
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      >
        <TouchableOpacity
          onPress={() => setStep("bike")}
          style={styles.backButton}
        >
          <Text style={styles.backText}>
            ← Volver
          </Text>
        </TouchableOpacity>

        <ModelHeader
            brand={marca}
            model={modelo}
            year={anio}
     />
        {systems.map((item) => (
          <SystemCard
            key={item.id}
            icon={item.icon}
            title={item.title}
            subtitle={item.subtitle}
            onPress={() => {
              setSystem(item.title);
              setStep("symptom");
            }}
          />
        ))}
      </ScrollView>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.title}>
        Seleccionar Moto
      </Text>

      <Text style={styles.subtitle}>
        Marca
      </Text>

      <Picker
        selectedValue={marca}
        onValueChange={(value) => {
          const nuevaMarca =
            value as keyof typeof motos;

          setMarca(nuevaMarca);

          const datos = motos[
        nuevaMarca
        ] as Record<string, string[]>;

        const primerModelo = Object.keys(datos)[0];

        setModelo(primerModelo);

        setAnio(datos[primerModelo]![0]);
        }}
         >
        {Object.keys(motos).map((m) => (
          <Picker.Item
             key={m}
             label={m}
             value={m}
          />
        ))}

      </Picker>

      <Text style={styles.subtitle}>
        Modelo
      </Text>

      <Picker
        selectedValue={modelo}
        onValueChange={(v) =>
          setModelo(v)
        }
      >
        {modelos.map((m) => (
          <Picker.Item
            key={m}
            label={m}
            value={m}
          />
        ))}
      </Picker>

      <Text style={styles.subtitle}>
        Año
      </Text>

      <Picker
        selectedValue={anio}
        onValueChange={(v) =>
          setAnio(v)
        }
      >
        {anios.map((a: string) => (
         <Picker.Item
           key={a}
           label={a}
           value={a}
         />
         ))}
        
      </Picker>

      <TouchableOpacity
        style={styles.startButton}
        onPress={() => setStep("system")}
      >
        <Text style={styles.startText}>
          COMENZAR DIAGNÓSTICO
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111111",
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  title: {
    color: "white",
    fontSize: 30,
    fontWeight: "700",
    marginTop: 20,
    marginBottom: 20,
  },

  subtitle: {
    color: "#E10600",
    fontSize: 18,
    marginTop: 15,
    marginBottom: 8,
  },

  backButton: {
    marginTop: 20,
    marginBottom: 25,
  },

  backText: {
    color: "#E10600",
    fontSize: 18,
    fontWeight: "700",
  },

  startButton: {
    backgroundColor: "#E10600",
    borderRadius: 18,
    padding: 18,
    alignItems: "center",
    marginTop: 30,
  },

  startText: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
  },
});