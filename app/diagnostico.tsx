import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function Diagnostico() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#111111",
        padding: 20,
        justifyContent: "center",
      }}
    >
      <Text
        style={{
          color: "white",
          fontSize: 30,
          fontWeight: "bold",
          marginBottom: 10,
        }}
      >
        Diagnóstico
      </Text>

      <Text
        style={{
          color: "#999",
          fontSize: 18,
          marginBottom: 30,
        }}
      >
        ¿Qué vehículo querés diagnosticar?
      </Text>

      <Pressable
        style={{
          backgroundColor: "#1A1A1A",
          padding: 20,
          borderRadius: 18,
          marginBottom: 15,
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <Ionicons name="bicycle" size={30} color="#E10600" />
        <Text
          style={{
            color: "white",
            fontSize: 22,
            marginLeft: 15,
          }}
        >
          Moto
        </Text>
      </Pressable>

      <Pressable
        style={{
          backgroundColor: "#1A1A1A",
          padding: 20,
          borderRadius: 18,
          marginBottom: 15,
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <Ionicons name="car-sport" size={30} color="#E10600" />
        <Text
          style={{
            color: "white",
            fontSize: 22,
            marginLeft: 15,
          }}
        >
          Auto
        </Text>
      </Pressable>

      <Pressable
        style={{
          backgroundColor: "#1A1A1A",
          padding: 20,
          borderRadius: 18,
          marginBottom: 15,
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <Ionicons name="trail-sign" size={30} color="#E10600" />
        <Text
          style={{
            color: "white",
            fontSize: 22,
            marginLeft: 15,
          }}
        >
          ATV
        </Text>
      </Pressable>

      <Pressable
        onPress={() => router.back()}
        style={{
          marginTop: 40,
          alignItems: "center",
        }}
      >
        <Text
          style={{
            color: "#E10600",
            fontSize: 18,
          }}
        >
          ← Volver
        </Text>
      </Pressable>
    </View>
  );
}