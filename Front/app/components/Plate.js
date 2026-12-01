import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { Card } from "./Card";

export function Plate({ plate, onPress }) {
  return (
    <Card key={plate.id} style={styles.card} onPress={onPress}>
      <View style={styles.infoContainer}>
        <Text style={styles.name}>{plate.name}</Text>
        <Text style={styles.description}>{plate.description}</Text>
        <Text style={styles.priceText}>{plate.price} €</Text>
      </View>
    </Card>
  );
}
const styles = StyleSheet.create({
  card: {
    marginVertical: 3,
  },

  infoContainer: {
    padding: 10,
  },
  name: {
    fontSize: 14,
    fontWeight: "normal",
  },
  description: {
    fontSize: 12,
    fontWeight: "400",
    color: "#787878",
  },
  priceText: {
    fontSize: 12,
    fontWeight: "400",
    color: "#67C6F0",
  },
});
export default Plate;
