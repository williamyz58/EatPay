import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

import { Card } from "./Card";

export function Restaurant({ restaurant, onPress }) {
  return (
    <Card key={restaurant.id} style={styles.card} onPress={onPress}>
      <Image
        style={styles.restaurantContainer}
        source={{
          uri: restaurant.image,
        }}
      />
      <View style={styles.infoContainer}>
        <Text style={styles.name}>{restaurant.name}</Text>
        <Text style={styles.description}>{restaurant.description}</Text>
      </View>
    </Card>
  );
}
const styles = StyleSheet.create({
  card: {
    marginVertical: 10,
  },
  restaurantContainer: {
    height: 130,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  infoContainer: {
    padding: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
  },

  description: {
    fontSize: 14,
    fontWeight: "400",
    color: "#787878",
  },
});
export default Restaurant;
