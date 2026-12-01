import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  FlatList,
  View,
  ImageBackground,
  Text,
  TouchableHighlight,
  Alert,
} from "react-native";
import PlateCart from "../components/PlateCart";
import AsyncStorage from "@react-native-async-storage/async-storage";

function CartScreen({ navigation, route }) {
  const { restaurant } = route.params;
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState({});
  const { table } = route.params;
  const [total, setTotal] = useState(route.params.total.toFixed(2));

  const getUser = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem("@user");
      setUser(JSON.parse(jsonValue));
    } catch (e) {}
  };
  const getCart = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem("@cart");
      setCart(JSON.parse(jsonValue));
    } catch (e) {}
  };
  function addToCart(plate) {
    const item = cart.find((item) => item.id == plate.id);
    if (!item) {
      setCart([
        ...cart,
        {
          id: plate.id,
          qty: 1,
          plate,
          totalPrice: parseFloat(plate.price),
        },
      ]);
    } else {
      cart.map((item) => {
        if (item.id == plate.id) {
          item.qty++;
          item.totalPrice += parseFloat(plate.price);
        }
      });
    }
    let tot = parseFloat(total) + parseFloat(plate.price);
    setTotal(tot.toFixed(2));
    //console.log(cart);
  }
  function quitToCart(plate) {
    const item = cart.find((item) => item.id == plate.id);
    if (item) {
      cart.map((item) => {
        if (item.id == plate.id) {
          if (item.qty < 2) {
            //console.log(cart.indexOf(item));
            cart.splice(cart.indexOf(item), 1);
            if (cart.length == 0)
              navigation.navigate("MakeOrderScreen", {
                restaurantId: restaurant.id,
              });
          }
          if (item.qty > 0) {
            if (total - parseFloat(plate.price) < 0) setTotal(0);
            else {
              let tot = parseFloat(total) - parseFloat(plate.price);
              setTotal(tot.toFixed(2));
            }
          }
          item.qty--;
          item.totalPrice -= plate.price;
        }
      });
    }
  }
  function renderProduct({ item: plateCart }) {
    return (
      <PlateCart
        plateCart={plateCart}
        onPressAdd={() => addToCart(plateCart.plate)}
        onPressQuit={() => quitToCart(plateCart.plate)}
      />
    );
  }
  const handleConfirmOrder = () => {
    if (cart.length == 0) {
      Alert.alert("Empty Cart");
      return;
    }
    fetch("http://192.168.1.17:8080/order", {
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
        state: "NEW",
        plates: cart,
      }),
    })
      .then((response) => response.json())
      .then((responseJson) => {
        if (responseJson.status != "500" && responseJson.status != "400") {
          Alert.alert("ORDER CONFIRMED!");
          navigation.navigate("Table");
        } else {
          Alert.alert("Please refresh");
        }
      })
      .catch((error) => {
        console.error(error);
      });
  };
  useEffect(() => {
    getUser();
    getCart();
    //console.log(route);
  }, []);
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
        <Text style={styles.descriptionText}> CART RESUME</Text>
        <View style={styles.lineBottom}></View>
      </View>

      <FlatList
        style={styles.productsList}
        contentContainerStyle={styles.productsListContainer}
        data={cart}
        renderItem={renderProduct}
      />
      <View style={styles.totalStyleContainer}>
        <Text style={styles.totalTextStyle}>TOTAL: {total} €</Text>
        <TouchableHighlight
          style={styles.touchableLogin}
          onPress={handleConfirmOrder}
        >
          <View style={styles.loginButton}>
            <Text>CONFIRM ORDER</Text>
          </View>
        </TouchableHighlight>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  containerPrincipal: {
    flex: 1,
    backgroundColor: "#F9FBF0",
  },
  containerText: {
    alignItems: "center",
    flex: 0.27,
    backgroundColor: "#F9FBF0",
  },
  container2: {
    flex: 0.18,
    alignItems: "center",
    backgroundColor: "#F9FBF0",
  },
  productsList: {
    backgroundColor: "#F9FBF0",
    flex: 0.8,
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
    marginTop: 6,
    marginBottom: 6,
  },
  touchableLogin: {
    width: "90%",
    borderRadius: 20,
    bottom: 0,
  },
  loginButton: {
    height: 50,
    backgroundColor: "#67C6F0",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
  },
});

export default CartScreen;
