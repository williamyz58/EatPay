import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Card } from "./Card";

export function OrderUser({ order, onPress }) {
  const [user, setUser] = useState({});
  const getUser = async () => {
    try {
      const response = await fetch(
        "http://192.168.1.17:8080/user/get-by-id/" + order.user.id
      );
      const json = await response.json();
      setUser(json);
    } catch (error) {
    } finally {
    }
  };
  useEffect(() => {
    getUser();
  }, []);
  return (
    <Card key={order.id} style={styles.card} onPress={onPress}>
      <View style={styles.infoContainer}>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.name}>Order: {order.date}</Text>
        <Text style={styles.description}>Total: {order.price} €</Text>
      </View>
      <View style={styles.iconsContainer}>
        <Ionicons name="md-chevron-forward" size={25} color="#67C6F0" />
      </View>
    </Card>
  );
}
const styles = StyleSheet.create({
  card: {
    marginVertical: 3,
    flexDirection: "row",
  },
  iconsContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
  },

  infoContainer: {
    padding: 10,
  },
  name: {
    fontSize: 14,
    fontWeight: "normal",
  },
  description: {
    fontSize: 13,
    fontWeight: "400",
    color: "#787878",
  },
});
export default OrderUser;
