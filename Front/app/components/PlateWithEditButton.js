import React, { useEffect, useState, useContext } from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { FoodCard } from "./FoodCard";

export function PlateWithEditButton({ plate, onPressEdit }) {
  return (
    <FoodCard key={plate.id} style={styles.card}>
      <View style={styles.infoContainer}>
        <Text style={styles.name}>{plate.name}</Text>
        <Text style={styles.description}>{plate.description}</Text>
        <Text style={styles.description}>Price: {plate.price} €</Text>
      </View>
      <View style={styles.iconsContainer}>
        <TouchableOpacity onPress={onPressEdit}>
          <Ionicons
            style={styles.iconsStyle}
            name="md-pencil"
            size={25}
            color="green"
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
    fontSize: 13,
    fontWeight: "normal",
  },
  description: {
    fontSize: 12,
    fontWeight: "400",
    color: "#787878",
  },
});
export default PlateWithEditButton;
