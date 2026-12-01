import React, { useEffect, useState, useContext } from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { FoodCard } from "./FoodCard";

export function PlateCart({ plateCart, onPressAdd, onPressQuit }) {
  const [quantity, setQuantity] = useState(plateCart.qty);
  function addToCart() {
    setQuantity(quantity + 1);
    onPressAdd();
  }
  function quitToCart() {
    if (quantity > 0) {
      setQuantity(quantity - 1);
      onPressQuit();
    }
  }
  return (
    <FoodCard key={plateCart.plate.id} style={styles.card}>
      <View style={styles.infoContainer}>
        <Text style={styles.name}>{plateCart.plate.name}</Text>
        <Text style={styles.description}>{plateCart.plate.description}</Text>
        <Text style={styles.description}>{plateCart.plate.price} €</Text>
      </View>
      <View style={styles.iconsContainer}>
        <Text style={styles.quantityStyle}>{quantity}</Text>
        <TouchableOpacity onPress={addToCart}>
          <Ionicons
            style={styles.iconsStyle}
            name="md-add"
            size={25}
            color="green"
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={quitToCart}>
          <Ionicons
            style={styles.iconsStyle}
            name="md-remove"
            size={25}
            color="red"
          />
        </TouchableOpacity>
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
  },

  infoContainer: {
    padding: 10,
    flex: 3,
  },
  iconsContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
  },
  touchableStyle: {
    marginRight: 10,
  },
  iconsStyle: {
    borderColor: "black",
    borderWidth: 1,
    borderRadius: 10,
    marginRight: 12,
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
export default PlateCart;
