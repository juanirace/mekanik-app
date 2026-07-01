import { Ionicons } from "@expo/vector-icons";
import { ImageBackground, Text, TextInput, View } from "react-native";

export default function Header() {
  return (
    <View
      style={{
        borderRadius: 28,
        overflow: "hidden",
        marginBottom: 25,
        backgroundColor: "#161616",
      }}
    >
      <ImageBackground
        source={require("../assets/images/hero.png")}
        resizeMode="cover"
        style={{
          height: 320,
          justifyContent: "flex-end",
        }}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.45)",
            justifyContent: "flex-end",
            padding: 22,
          }}
        >
          <Text
            style={{
              color: "#ffffff",
              fontSize: 48,
              fontWeight: "900",
              letterSpacing: 1,
            }}
          >
            MEKANIK
          </Text>

          <Text
            style={{
              color: "#d5d5d5",
              fontSize: 18,
              marginTop: 4,
              marginBottom: 18,
            }}
          >
            Tu asistente mecánico
          </Text>

          <View
            style={{
              backgroundColor: "#161616",
              borderRadius: 18,
              borderWidth: 1,
              borderColor: "#2f2f2f",
              flexDirection: "row",
              alignItems: "center",
              paddingHorizontal: 15,
              height: 58,
            }}
          >
            <Ionicons
              name="search"
              size={24}
              color="#E10600"
            />

            <TextInput
              placeholder="Buscar una falla, síntoma o código..."
              placeholderTextColor="#888"
              style={{
                flex: 1,
                color: "white",
                marginLeft: 12,
                fontSize: 16,
              }}
            />

            <Ionicons
              name="options-outline"
              size={24}
              color="#E10600"
            />
          </View>
        </View>
      </ImageBackground>
    </View>
  );
}