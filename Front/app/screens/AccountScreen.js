import React, { useEffect, useState } from "react";
import { Restaurant } from "../components/Restaurant";
import { Order } from "../components/Order";
import { Text, StyleSheet, FlatList, View, RefreshControl } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const wait = (timeout) => {
  return new Promise((resolve) => setTimeout(resolve, timeout));
};

function AccountScreen({ navigation }) {
  const [user, setUser] = useState({});
  const [refreshing, setRefreshing] = React.useState(false);
  const [data, setData] = useState([]);

  const getOrdersAndUser = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem("@user");
      setUser(JSON.parse(jsonValue));

      const response = await fetch(
        "http://192.168.1.17:8080/order/get-by-user/" + JSON.parse(jsonValue).id
      );
      const json = await response.json();
      setData(json);
    } catch (error) {
    } finally {
    }
  };
  const handleOrderDetail = async (order) => {
    try {
      const response = await fetch(
        "http://192.168.1.17:8080/restaurant/get/" + order.restaurant.id
      );
      const restaurant = await response.json();

      const response2 = await fetch(
        "http://192.168.1.17:8080/table/get/" + order.table.id
      );
      const table = await response2.json();
      navigation.navigate("OrderDetailScreen", {
        order: order,
        restaurant: restaurant,
        table: table,
        user: user,
      });
    } catch (error) {
    } finally {
    }
  };
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    getOrdersAndUser();
    wait(800).then(() => setRefreshing(false));
  }, []);

  useEffect(() => {
    getOrdersAndUser();
  }, []);

  function renderProduct({ item: order }) {
    return <Order order={order} onPress={() => handleOrderDetail(order)} />;
  }
  return (
    <View style={styles.containerPrincipal}>
      <View style={styles.containerText}>
        <Text style={styles.nameText}>Welcome {user.name}</Text>
      </View>
      <View style={styles.container2}>
        <View style={styles.containerMyOrderText}>
          <Text style={styles.orderText}>MY ORDERS </Text>
        </View>

        <FlatList
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          style={styles.productsList}
          contentContainerStyle={styles.productsListContainer}
          data={data}
          renderItem={renderProduct}
        />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  containerPrincipal: {
    flex: 1,
    backgroundColor: "#F9FBF0",
  },
  productsListContainer: {
    backgroundColor: "#F9FBF0",
    paddingVertical: 8,
    marginHorizontal: 8,
  },
  productsList: {
    backgroundColor: "#F9FBF0",
    flex: 5,
  },
  containerText: {
    flex: 1,
    backgroundColor: "#F9FBF0",
    alignItems: "center",
  },
  containerMyOrderText: {
    alignItems: "center",
    backgroundColor: "#F9FBF0",
    borderBottomColor: "#67C6F0",
    borderBottomWidth: 2.5,
  },
  container2: {
    flex: 5,
  },
  nameText: {
    top: 20,
    fontSize: 30,
    fontWeight: "bold",
  },
  orderText: {
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default AccountScreen;
