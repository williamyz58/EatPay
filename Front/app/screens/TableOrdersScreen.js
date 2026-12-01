import React, { useEffect, useState } from "react";
import { OrderUser } from "../components/OrderUser";
import {
  StyleSheet,
  FlatList,
  View,
  ImageBackground,
  Text,
  RefreshControl,
} from "react-native";
const wait = (timeout) => {
  return new Promise((resolve) => setTimeout(resolve, timeout));
};
function TableOrdersScreen({ navigation, route }) {
  const [data, setData] = useState([]);
  const { restaurant } = route.params;
  const { table } = route.params;
  const { user } = route.params;
  const [refreshing, setRefreshing] = React.useState(false);

  const getOrders = async () => {
    try {
      const response = await fetch(
        "http://192.168.1.17:8080/order/get-table-orders/" +
          table.id +
          "/" +
          restaurant.id
      );
      const json = await response.json();
      setData(json);
    } catch (error) {
    } finally {
    }
  };
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    getOrders();
    wait(800).then(() => setRefreshing(false));
  }, []);
  useEffect(() => {
    getOrders();
  }, []);

  function renderProduct({ item: order }) {
    return (
      <OrderUser
        order={order}
        onPress={() => {
          navigation.navigate("OrderDetailScreen", {
            order: order,
            restaurant: restaurant,
            table: table,
            user: user,
          });
        }}
      />
    );
  }
  return (
    <View style={styles.containerPrincipal}>
      <ImageBackground
        style={styles.containerText}
        source={{
          uri: restaurant.image,
        }}
      ></ImageBackground>
      <View style={styles.container2}>
        <Text style={styles.nameText}> {restaurant.name} </Text>
        <View style={styles.lineTop}></View>
        <Text style={styles.table}>Table: {table.number_table}</Text>
        <Text style={styles.descriptionText}>TABLE ORDERS</Text>
        <View style={styles.lineBottom}></View>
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
  );
}
const styles = StyleSheet.create({
  productsList: {
    backgroundColor: "#F9FBF0",
  },
  productsListContainer: {
    backgroundColor: "#F9FBF0",
    paddingVertical: 8,
    marginHorizontal: 8,
  },
  productsList: {
    backgroundColor: "#F9FBF0",
    flex: 1,
  },
  countPlatesStyle: {
    borderWidth: 1,
    borderColor: "#FC802A",
    alignItems: "center",
    justifyContent: "center",
    width: 24,
    position: "absolute",
    top: 65,
    right: 10,
    height: 24,
    backgroundColor: "#FDAA71",
    borderRadius: 100,
  },
  cartButtonStyle: {
    borderWidth: 1,
    borderColor: "black",
    alignItems: "center",
    justifyContent: "center",
    width: 70,
    position: "absolute",
    top: 70,
    right: 18,
    height: 70,
    backgroundColor: "#8DECFB",
    borderRadius: 100,
  },
  productsListContainer: {
    backgroundColor: "#F9FBF0",
    paddingVertical: 8,
    marginHorizontal: 8,
  },
  containerPrincipal: {
    flex: 1,
    backgroundColor: "#F9FBF0",
  },
  containerText: {
    alignItems: "center",
    flex: 0.2,
    backgroundColor: "#F9FBF0",
  },
  container2: {
    flex: 0.18,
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
  },
  nameText: {
    marginTop: 10,
    fontSize: 25,
    fontWeight: "bold",
  },
  descriptionText: {
    fontSize: 16,
    fontWeight: "normal",

    marginBottom: 6,
  },
  table: {
    fontSize: 16,
    fontWeight: "normal",
    marginTop: 6,
  },
});

export default TableOrdersScreen;
