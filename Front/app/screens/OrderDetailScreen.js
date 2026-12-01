import React, { useEffect, useState } from "react";
import {
  Text,
  View,
  StyleSheet,
  ImageBackground,
  FlatList,
} from "react-native";
import PlateOrder from "../components/PlateOrder";

function OrderDetailScreen({ navigation, route }) {
  const { restaurant } = route.params;
  const { table } = route.params;
  const { order } = route.params;
  const [cart, setCart] = useState([]);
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
  const getCart = async () => {
    try {
      const response = await fetch(
        "http://192.168.1.17:8080/plate/get-cart/" + order.id
      );
      const json = await response.json();
      setCart(json);
    } catch (error) {
    } finally {
    }
  };
  useEffect(() => {
    getCart();
    getUser();
  }, []);

  function renderProduct({ item: plate }) {
    return <PlateOrder plate={plate} />;
  }
  return (
    <View style={styles.containerPrincipal}>
      <ImageBackground
        style={styles.containerImage}
        source={{
          uri: restaurant.image,
        }}
      ></ImageBackground>

      <View style={styles.container2}>
        <Text style={styles.nameText}> {restaurant.name} </Text>
        <View style={styles.lineTop}></View>
        <Text style={styles.order}> Order: {order.date} </Text>
        <Text style={styles.userText}>{user.name}</Text>
        <Text style={styles.tableNumberText}>Table: {table.number_table}</Text>

        <Text style={styles.total}> Total: {order.price} €</Text>
        <View style={styles.lineBottom}></View>
      </View>
      <View style={styles.flatListContainer}>
        <FlatList data={cart} renderItem={renderProduct} />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  flatListContainer: {
    flex: 1,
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
    flex: 0.22,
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
  userText: {
    fontSize: 15,
    fontWeight: "normal",
  },
  tableNumberText: {
    fontSize: 13,
    fontWeight: "normal",
  },
  order: {
    marginTop: 6,
    fontSize: 15,
    fontWeight: "normal",
  },
  total: {
    fontSize: 18,
    fontWeight: "normal",
    marginTop: 6,
  },
});

export default OrderDetailScreen;
