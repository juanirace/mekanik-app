import React from "react";
import { StyleSheet, View, ViewProps } from "react-native";

import { COLORS, RADIUS } from "../../constants/theme";

type Props = ViewProps;

export default function AppCard({
  style,
  children,
  ...rest
}: Props) {
  return (
    <View
      style={[styles.card, style]}
      {...rest}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,

    borderRadius: RADIUS.large,

    borderWidth: 1,

    borderColor: COLORS.border,

    padding: 20,
  },
});