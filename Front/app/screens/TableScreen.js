import React, { useEffect, useState } from "react";
import {
  Image,
  Text,
  View,
  StyleSheet,
  TextInput,
  TouchableHighlight,
  ScrollView,
  ImageBackground,
  RefreshControl,
  SafeAreaView,
  Button,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { storeTable } from "../storage/Storage";

import { useFocusEffect } from "@react-navigation/native";

const wait = (timeout) => {
  return new Promise((resolve) => setTimeout(resolve, timeout));
};
function TableScreen({ navigation }) {
  const [restaurant, setRestaurant] = useState([]);
  const [table, setTable] = useState({});
  const [user, setUser] = useState({});
  const [refreshing, setRefreshing] = React.useState(false);
  useFocusEffect(
    React.useCallback(() => {
      refreshTable();
      getRestaurant();
    }, [])
  );
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    refreshTable();
    getRestaurant();
    wait(800).then(() => setRefreshing(false));
  }, []);

  const handlePayOrder = async () => {
    try {
      const response = await fetch(
        "http://192.168.1.17:8080/plate/get-all-plates-cart/" +
          user.id +
          "/" +
          restaurant.id +
          "/" +
          table.id
      );
      const json = await response.json();

      const response2 = await fetch(
        "http://192.168.1.17:8080/plate/get-all-other-paying-plates/" +
          user.id +
          "/" +
          restaurant.id +
          "/" +
          table.id
      );
      const json2 = await response2.json();
      navigation.navigate("PayOrdersScreen", {
        restaurant: restaurant,
        table: table,
        user: user,
        cart: json,
        payOtherCart: json2,
      });
    } catch (error) {
    } finally {
    }
  };
  const refreshTable = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem("@user");
      setUser(JSON.parse(jsonValue));
      const response = await fetch(
        "http://192.168.1.17:8080/table/get/" + JSON.parse(jsonValue).table_id
      );
      const json = await response.json();
      storeTable(json);
      setTable(json);
    } catch (error) {
    } finally {
    }
  };

  const getRestaurant = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem("@restaurant");
      setRestaurant(JSON.parse(jsonValue));
    } catch (e) {}
  };

  useEffect(() => {
    refreshTable();
    getRestaurant();
  }, []);
  if (user.table_id == null) {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.scrollView}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        >
          <View style={styles.containerNull}>
            <Text style={styles.joinTableText}>PLEASE JOIN TO A TABLE</Text>
            <Button title={"Already joined?"} onPress={onRefresh} />
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }
  return (
    <View style={styles.containerPrincipal}>
      <ImageBackground
        style={styles.containerImage}
        source={{
          uri: restaurant.image,
        }}
      ></ImageBackground>
      <ScrollView
        contentContainerStyle={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={styles.container2}>
          <Text style={styles.nameText}> {restaurant.name} </Text>
          <View style={styles.lineTop}></View>
          <Text style={styles.tableNumberText}>
            {" "}
            Table number: {table.number_table}{" "}
          </Text>
          <Text style={styles.capacityText}>
            {" "}
            Capacity Occupied: {table.capacity_occupied}{" "}
          </Text>
          <View style={styles.lineBottom}></View>
          <TouchableHighlight
            style={styles.touchableMenu}
            onPress={() => {
              navigation.navigate("MakeOrderScreen", {
                restaurant: restaurant,
                table: table,
              });
            }}
          >
            <View style={styles.makeOrderButton}>
              <Text>Make Order</Text>
            </View>
          </TouchableHighlight>
          <TouchableHighlight
            style={styles.touchableTable}
            onPress={() => {
              navigation.navigate("OrdersRestaurant", {
                restaurant: restaurant,
                table: table,
                user: user,
              });
            }}
          >
            <View style={styles.myOrdersButton}>
              <Text>My Orders</Text>
            </View>
          </TouchableHighlight>
          <TouchableHighlight
            style={styles.touchableTable}
            onPress={() => {
              navigation.navigate("TableOrders", {
                restaurant: restaurant,
                table: table,
                user: user,
              });
            }}
          >
            <View style={styles.tableOrdersButton}>
              <Text>Table Orders</Text>
            </View>
          </TouchableHighlight>
          <TouchableHighlight
            style={styles.touchableTable}
            onPress={() => {
              handlePayOrder();
            }}
          >
            <View style={styles.payOrderButton}>
              <Text>Pay Order</Text>
            </View>
          </TouchableHighlight>
        </View>
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  containerNull: {
    flex: 1,
    alignItems: "center",
    alignContent: "center",
    justifyContent: "center",
  },
  containerPrincipal: {
    flex: 1,
    backgroundColor: "#F9FBF0",
  },
  containerImage: {
    alignItems: "center",
    flex: 0.2,
    backgroundColor: "#F9FBF0",
  },
  container2: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#F9FBF0",
  },
  lineTop: {
    width: "90%",
    alignItems: "center",
    borderBottomWidth: 2,
    borderBottomColor: "#67C6F0",
    marginTop: 5,
  },
  lineBottom: {
    width: "90%",
    alignItems: "center",
    borderBottomWidth: 2,
    borderBottomColor: "#67C6F0",
    marginBottom: 10,
  },
  nameText: {
    marginTop: 10,
    fontSize: 25,
    fontWeight: "bold",
  },
  tableNumberText: {
    fontSize: 16,
    fontWeight: "normal",
    marginTop: 6,
  },
  capacityText: {
    fontSize: 16,
    fontWeight: "normal",
    marginBottom: 6,
  },
  touchableMenu: {
    marginVertical: 5,
    width: "97%",
    borderRadius: 20,
  },
  makeOrderButton: {
    height: 50,
    backgroundColor: "#E6E7D8",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
  },
  touchableTable: {
    marginVertical: 5,
    width: "97%",
    borderRadius: 20,
  },
  myOrdersButton: {
    height: 50,
    backgroundColor: "#E6E7D8",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
  },
  tableOrdersButton: {
    height: 50,
    backgroundColor: "#E6E7D8",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
  },
  payOrderButton: {
    height: 50,
    backgroundColor: "#67C6F0",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
  },
  scrollView: {
    flex: 5,
  },
  container: {
    flex: 1,
  },
  joinTableText: {
    fontSize: 18,
  },
});

export default TableScreen;
