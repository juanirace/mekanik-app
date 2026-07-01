import { Picker } from "@react-native-picker/picker";
import React, { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { motos } from "../data/motos";

export default function BuscarScreen() {
  const [marca, setMarca] = useState("Honda");
  const [modelo, setModelo] = useState("CRF450R");
  const [anio, setAnio] = useState("2023");
  const [resultado, setResultado] = useState("");

  const datosMarca = motos[marca as keyof typeof motos] as Record<
    string,
    string[]
  >;

  const modelos = Object.keys(datosMarca);
  const anios = datosMarca[modelo] ?? [];

  const boton = {
    backgroundColor: "#1A1A1A",
    padding: 18,
    borderRadius: 15,
    marginBottom: 15,
  };

  const texto = {
    color: "white",
    fontSize: 18,
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#111111",
        padding: 20,
      }}
    >
      <Text
        style={{
          color: "#E10600",
          fontSize: 36,
          fontWeight: "bold",
          marginTop: 60,
          marginBottom: 20,
        }}
      >
        Buscar Fallas
      </Text>

      <Text style={{ color: "white" }}>Marca</Text>

      <Picker
        selectedValue={marca}
        onValueChange={(itemValue) => {
          const nuevaMarca = itemValue as keyof typeof motos;

          setMarca(nuevaMarca);

          const datos = motos[nuevaMarca] as Record<string, string[]>;
          const primerModelo = Object.keys(datos)[0];

          setModelo(primerModelo);
          setAnio(datos[primerModelo][0]);
        }}
        style={{
          color: "white",
          backgroundColor: "#1A1A1A",
        }}
      >
        {Object.keys(motos).map((m) => (
          <Picker.Item key={m} label={m} value={m} />
        ))}
      </Picker>

      <Text style={{ color: "white", marginTop: 15 }}>
        Modelo
      </Text>

      <Picker
        selectedValue={modelo}
        onValueChange={(itemValue) => {
          const nuevoModelo = itemValue as string;

          setModelo(nuevoModelo);
          setAnio(datosMarca[nuevoModelo][0]);
        }}
        style={{
          color: "white",
          backgroundColor: "#1A1A1A",
        }}
      >
        {modelos.map((m) => (
          <Picker.Item key={m} label={m} value={m} />
        ))}
      </Picker>

      <Text style={{ color: "white", marginTop: 15 }}>
        Año
      </Text>

      <Picker
        selectedValue={anio}
        onValueChange={(itemValue) => setAnio(itemValue)}
        style={{
          color: "white",
          backgroundColor: "#1A1A1A",
        }}
      >
        {anios.map((a) => (
          <Picker.Item key={a} label={a} value={a} />
        ))}
      </Picker>

      <View
        style={{
          marginTop: 30,
        }}
      >
        <TouchableOpacity
          style={boton}
          onPress={() =>
            setResultado(
              "• Batería descargada\n• Fusible quemado\n• Bobina\n• Sensor CKP\n• ECU\n\n➡️ Revisar batería y chispa primero."
            )
          }
        >
          <Text style={texto}>🔴 No arranca</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={boton}
          onPress={() =>
            setResultado(
              "• Bujía\n• Bobina\n• CDI/ECU\n• Sensor CKP\n\n➡️ Revisar chispa en la bujía."
            )
          }
        >
          <Text style={texto}>⚡ No tiene chispa</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={boton}
          onPress={() =>
            setResultado(
              "• Bomba\n• Filtro\n• Inyector\n• Relé\n\n➡️ Medir presión de combustible."
            )
          }
        >
          <Text style={texto}>⛽ No llega combustible</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={boton}
          onPress={() =>
            setResultado(
              "• Bajo nivel de refrigerante\n• Radiador tapado\n• Electroventilador\n• Junta de tapa\n\n➡️ Revisar circuito de refrigeración."
            )
          }
        >
          <Text style={texto}>🌡 Se calienta</Text>
        </TouchableOpacity>
      </View>

      {resultado !== "" && (
        <View
          style={{
            backgroundColor: "#1A1A1A",
            padding: 20,
            borderRadius: 15,
            marginTop: 20,
          }}
        >
          <Text
            style={{
              color: "white",
              fontSize: 17,
              lineHeight: 28,
            }}
          >
            {resultado}
          </Text>
        </View>
      )}
    </View>
  );
}