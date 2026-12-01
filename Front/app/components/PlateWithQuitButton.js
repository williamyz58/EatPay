import React, { useEffect, useState, useContext } from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { FoodCard } from "./FoodCard";

export function PlateWithQuitButtons({ plate, onPressQuit }) {
  const [quantity, setQuantity] = useState(plate.qty);
  const [total, setTotal] = useState(0);
  const [plateUser, setPlateUser] = useState({});

  const getPlateUser = async () => {
    try {
      const response = await fetch(
        "http://192.168.1.17:8080/plate/get-user/" + plate.id
      );
      const json = await response.json();
      setPlateUser(json);
    } catch (error) {
    } finally {
    }
  };

  useEffect(() => {
    getPlateUser();
    setTotal((parseFloat(plate.item_price) * parseFloat(plate.qty)).toFixed(2));
  }, []);

  function quitToCart() {
    if (quantity > 0) {
      onPressQuit();
    }
  }
  return (
    <FoodCard key={plate.id} style={styles.card}>
      <View style={styles.infoContainer}>
        <Text style={styles.name}>
          {plateUser.name} -- {plate.plate.name}
        </Text>
        <Text style={styles.description}>{plate.plate.description}</Text>
        <Text style={styles.description}>Unit Price: {plate.item_price} €</Text>
        <Text style={styles.description}>Total: {total} €</Text>
      </View>
      <View style={styles.iconsContainer}>
        <Text style={styles.quantityStyle}>{quantity}</Text>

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
export default PlateWithQuitButtons;
