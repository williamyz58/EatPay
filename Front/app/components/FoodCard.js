import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

export function FoodCard({ style, children, onPress }) {
  return (
    <View style={[styles.card, style]} onPress={onPress}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#F9FBF0",
    borderRadius: 0,
    shadowOpacity: 0.1,
    shadowRadius: 3,
    shadowColor: "black",
    shadowOffset: {
      height: 0,
      width: 0,
    },
    elevation: 1,
  },
});
