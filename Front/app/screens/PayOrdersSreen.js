import React, { useEffect, useState } from "react";
import {
  Text,
  View,
  StyleSheet,
  ImageBackground,
  FlatList,
  TouchableHighlight,
  RefreshControl,
  Alert,
} from "react-native";
import PlateOrder from "../components/PlateOrder";
import PlateWithAddButtons from "../components/PlateWithAddButton";
import PlateWithQuitButtons from "../components/PlateWithQuitButton";
import { storeUser, storeRestaurant, storeTable } from "../storage/Storage";
const wait = (timeout) => {
  return new Promise((resolve) => setTimeout(resolve, timeout));
};
function PayOrdersScreen({ navigation, route }) {
  const { restaurant } = route.params;
  const { table } = route.params;
  const { user } = route.params;
  const [cart, setCart] = useState(route.params.cart);
  const [total, setTotal] = useState(0);
  const [tableCart, setTableCart] = useState([]);
  const [payOtherCart, setPayOtherCart] = useState(route.params.payOtherCart);
  const [refreshing, setRefreshing] = React.useState(false);
  const [finalCart, setFinalCart] = useState([]);
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    getTableOrders();
    getMyPlatesAndOtherPayingPlates();
    wait(800).then(() => setRefreshing(false));
  }, []);

  const getMyPlatesAndOtherPayingPlates = async () => {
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
      setCart(json);

      const response2 = await fetch(
        "http://192.168.1.17:8080/plate/get-all-other-paying-plates/" +
          user.id +
          "/" +
          restaurant.id +
          "/" +
          table.id
      );
      const json2 = await response2.json();
      setPayOtherCart(json2);
      let tot = 0;
      json.forEach((element) => {
        tot = tot + parseFloat(element.item_price) * parseFloat(element.qty);
      });

      json2.forEach((element) => {
        tot = tot + parseFloat(element.item_price) * parseFloat(element.qty);
      });
      setTotal(tot.toFixed(2));
    } catch (error) {
    } finally {
    }
  };

  const getTableOrders = async () => {
    try {
      const response = await fetch(
        "http://192.168.1.17:8080/plate/get-all-table-plates/" +
          user.id +
          "/" +
          restaurant.id +
          "/" +
          table.id
      );
      const json = await response.json();
      setTableCart(json);
    } catch (error) {
    } finally {
    }
  };

  const addToCart = async (plate) => {
    try {
      const response = await fetch(
        "http://192.168.1.17:8080/plate/get-order-plate/" + plate.id
      );
      const json = await response.json();
      if (json.user_id == user.id) {
        //comprobamos si es un plato pedido por nosotros
        setCart([
          //añadimos a nuestro carrito
          ...cart,
          {
            id: plate.id,
            qty: plate.qty,
            plate: plate.plate,
            item_price: plate.item_price,
          },
        ]);
      } else {
        setPayOtherCart([
          //añadimos al carrito de productos de otras personas
          ...payOtherCart,
          {
            id: plate.id,
            qty: plate.qty,
            plate: plate.plate,
            item_price: plate.item_price,
          },
        ]);
      }
    } catch (error) {
    } finally {
    }
    handleOtherCart(plate.id, user.id);
    const item = tableCart.find((item) => item.id == plate.id);
    tableCart.splice(tableCart.indexOf(item), 1);
    let tot =
      parseFloat(total) + parseFloat(plate.item_price) * parseFloat(plate.qty);
    setTotal(tot.toFixed(2));
  };
  const handleOtherCart = (plateOrderId, userId) => {
    fetch(
      "http://192.168.1.17:8080/plate/change-pay-user/" +
        plateOrderId +
        "/" +
        userId,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json;charset=UTF-8",
        },
      }
    )
      .then((response) => {
        if (response.status != "500") {
        } else {
          Alert.alert("Please refresh");
        }
      })
      .catch((error) => {
        console.error(error);
      });
  };
  function calculateTotal() {
    let tot = 0;
    cart.forEach((element) => {
      tot = tot + parseFloat(element.item_price) * parseFloat(element.qty);
    });

    payOtherCart.forEach((element) => {
      tot = tot + parseFloat(element.item_price) * parseFloat(element.qty);
    });
    setTotal(tot.toFixed(2));
  }

  function quitToCart(plate) {
    handleOtherCart(plate.id, "null");
    const item = payOtherCart.find((item) => item.id == plate.id);
    payOtherCart.splice(payOtherCart.indexOf(item), 1);
    setTableCart([
      ...tableCart,
      {
        id: plate.id,
        qty: plate.qty,
        plate: plate.plate,
        item_price: plate.item_price,
      },
    ]);
    if (total - parseFloat(plate.item_price) * parseFloat(plate.qty) < 0)
      setTotal(0);
    else {
      let tot =
        parseFloat(total) -
        parseFloat(plate.item_price) * parseFloat(plate.qty);
      setTotal(tot.toFixed(2));
    }
  }

  const handlePay = () => {
    fetch(
      "http://192.168.1.17:8080/plate/pay-plates-ordered/" +
        user.id +
        "/" +
        table.id,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json;charset=UTF-8",
        },
        body: JSON.stringify({
          price: total,
          table: {
            id: table.id,
          },
          restaurant: {
            id: restaurant.id,
          },
          user: {
            id: user.id,
          },
          state: "PAYED",
          plates: cart.concat(payOtherCart),
        }),
      }
    )
      .then((response) => response.json())
      .then((responseJson) => {
        if (
          responseJson.status != "500" ||
          responseJson.restaurant_id == null
        ) {
          storeRestaurant();
          storeTable();
          storeUser(responseJson);
          Alert.alert("PAY CONFIRMED");
          navigation.navigate("Restaurants");
        } else {
          Alert.alert("PLEASE REFRESH");
        }
      })
      .catch((error) => {
        console.error(error);
      });
  };

  useEffect(() => {
    calculateTotal();
    getTableOrders();
  }, []);

  function renderMyPlatesOrdered({ item: plate }) {
    return <PlateOrder plate={plate} />;
  }
  function renderTablePlatesOrdered({ item: plate }) {
    return (
      <PlateWithAddButtons plate={plate} onPressAdd={() => addToCart(plate)} />
    );
  }
  function renderOtherPlatesPaying({ item: plate }) {
    return (
      <PlateWithQuitButtons
        plate={plate}
        onPressQuit={() => quitToCart(plate)}
      />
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

      <View style={styles.container2}>
        <Text style={styles.nameText}> {restaurant.name} </Text>
        <View style={styles.lineTop}></View>
        <Text style={styles.userText}>{user.name}</Text>
        <Text style={styles.text}>YOUR TOTAL PLATES ORDERED</Text>
        <View style={styles.lineBottom}></View>
      </View>
      <View style={styles.flatListContainer}>
        <FlatList
          data={cart}
          renderItem={renderMyPlatesOrdered}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      </View>
      <View style={styles.tablePlatesContainer}>
        <Text style={styles.tittles}>TABLE PLATES</Text>
        <FlatList
          data={tableCart}
          renderItem={renderTablePlatesOrdered}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      </View>
      <View style={styles.otherPlatesContainer}>
        <Text style={styles.tittles}>PAYING OTHER PLATES</Text>
        <FlatList
          data={payOtherCart}
          renderItem={renderOtherPlatesPaying}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      </View>

      <View style={styles.totalStyleContainer}>
        <Text style={styles.totalTextStyle}>TOTAL: {total} €</Text>
        <TouchableHighlight style={styles.touchableButton} onPress={handlePay}>
          <View style={styles.payButton}>
            <Text>PAY</Text>
          </View>
        </TouchableHighlight>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  flatListContainer: {
    flex: 0.6,
  },
  otherPlatesContainer: {
    flex: 0.4,
  },
  tablePlatesContainer: {
    flex: 0.6,
    marginVertical: 5,
    borderBottomColor: "black",
    borderBottomWidth: 2,
    borderTopColor: "black",
    borderTopWidth: 2,
  },
  flatListStyle: {
    borderTopWidth: 2,
    borderTopColor: "#67C6F0",
  },
  totalStyleContainer: {
    flex: 0.2,
    justifyContent: "center",
    alignItems: "center",
    borderTopWidth: 0.5,
    borderTopColor: "#67C6F0",
  },
  totalTextStyle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  containerPrincipal: {
    flex: 1,
    backgroundColor: "#F9FBF0",
  },
  containerImage: {
    alignItems: "center",
    flex: 0.22,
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
  text: {
    fontSize: 15,
    fontWeight: "normal",
  },
  tittles: {
    fontSize: 15,
    fontWeight: "normal",
    marginVertical: 5,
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
  touchableButton: {
    width: "90%",
    borderRadius: 20,
    bottom: 0,
  },
  payButton: {
    height: 50,
    backgroundColor: "#67C6F0",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
  },
});

export default PayOrdersScreen;
