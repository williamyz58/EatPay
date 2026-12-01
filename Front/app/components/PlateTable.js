import React, { useEffect } from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

export function PlateTable({ plate, onPress }) {
  useEffect(() => {}, []);

  return (
    <View style={styles.infoContainer}>
      <Text style={styles.name}>
        {plate.plate.name} x {plate.qty}
      </Text>
    </View>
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
    padding: 8,
    flexDirection: "row",
    borderBottomWidth: 0.6,
    borderBottomColor: "black",
  },
  iconsContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
  },
  name: {
    fontSize: 12,
    fontWeight: "normal",
  },
  description: {
    fontSize: 12,
    fontWeight: "400",
    color: "#787878",
  },
});
export default PlateTable;
