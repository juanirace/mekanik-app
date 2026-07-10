import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Stats() {
  const items = [
    {
      icon: "car-sport",
      value: "5.382",
      label: "Fallas",
    },
    {
      icon: "bicycle",
      value: "124",
      label: "Modelos",
    },
    {
      icon: "book",
      value: "31",
      label: "Manuales",
    },
    {
      icon: "calculator",
      value: "250",
      label: "Cálculos",
    },
  ];

  return (
    <View style={styles.container}>
      {items.map((item, index) => (
        <React.Fragment key={index}>
          <View style={styles.item}>
            <Ionicons
              name={item.icon as any}
              size={28}
              color="#E10600"
            />

            <Text style={styles.value}>{item.value}</Text>

            <Text style={styles.label}>{item.label}</Text>
          </View>

          {index !== items.length - 1 && (
            <View style={styles.separator} />
          )}
        </React.Fragment>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 18,
    backgroundColor: "rgba(20,20,20,0.90)",

    borderRadius: 22,

    borderWidth: 1,
    borderColor: "#2C2C2C",

    flexDirection: "row",
    alignItems: "center",

    paddingVertical: 18,

    shadowColor: "#000",
    shadowOpacity: 0.45,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 10,
    },

    elevation: 12,
  },

  item: {
    flex: 1,
    alignItems: "center",
  },

  separator: {
    width: 1,
    height: 60,
    backgroundColor: "#333",
  },

  value: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
    marginTop: 8,
  },

  label: {
    color: "#B0B0B0",
    fontSize: 12,
    marginTop: 4,
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
});