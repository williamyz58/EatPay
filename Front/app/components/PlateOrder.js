import React, { useEffect, useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { FoodCard } from "./FoodCard";

export function PlateOrder({ plate, onPress }) {
  const [total, setTotal] = useState(0);
  const [quantity, setQuantity] = useState(plate.qty);
  useEffect(() => {
    setTotal((parseFloat(plate.item_price) * parseFloat(plate.qty)).toFixed(2));
  }, []);
  return (
    <FoodCard key={plate.id} style={styles.card} onPress={onPress}>
      <View style={styles.infoContainer}>
        <Text style={styles.name}>{plate.plate.name}</Text>
        <Text style={styles.description}>Unit Price: {plate.item_price} €</Text>

        <Text style={styles.description}>Total: {total} €</Text>
      </View>
      <View style={styles.iconsContainer}>
        <Text style={styles.quantityStyle}>{quantity}</Text>
      </View>
    </FoodCard>
  );
}
const styles = StyleSheet.create({
  card: {
    marginVertical: 3,
    flexDirection: "row",
  },
  quantityStyle: {
    marginRight: 10,
    fontSize: 14,
    fontWeight: "normal",
    borderColor: "black",
    borderWidth: 1,
    borderRadius: 0,
    backgroundColor: "#8DECFB",
    marginRight: 30,
  },
  infoContainer: {
    padding: 10,
  },
  iconsContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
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
});
export default PlateOrder;
