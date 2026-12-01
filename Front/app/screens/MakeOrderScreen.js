import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  FlatList,
  View,
  ImageBackground,
  Text,
  TouchableOpacity,
  Alert,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import PlateWithOrderButtons from "../components/PlateWithOrderButtons";
import { storeCart } from "../storage/Storage";

function MakeOrderScreen({ navigation, route }) {
  const [isLoading, setLoading] = useState(true);
  const [plates, setPlates] = useState([]);
  const { restaurant } = route.params;
  const { table } = route.params;
  const [cart, setCart] = useState([]);
  const [countPlates, setCountPlates] = useState(0);
  const [total, setTotal] = useState(0);

  const getPlate = async () => {
    try {
      const response = await fetch(
        "http://192.168.1.17:8080/plate/get/" + restaurant.id
      );
      const json = await response.json();
      setPlates(json);
      //console.log(json);
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  const handleCart = () => {
    if (cart.length == 0) {
      Alert.alert("Empty Cart");
      return;
    } else {
      storeCart(cart);
      navigation.navigate("Cart", {
        restaurant: restaurant,
        total: total,
        table: table,
      });
    }
  };

  function addToCart(plate) {
    setCountPlates(countPlates + 1);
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
    setTotal(total + parseFloat(plate.price));
  }
  function quitToCart(plate) {
    setCountPlates(countPlates - 1);
    const item = cart.find((item) => item.id == plate.id);
    if (item) {
      cart.map((item) => {
        if (item.id == plate.id) {
          if (item.qty < 2) {
            cart.splice(cart.indexOf(item), 1);
          }
          if (item.qty > 0) {
            if (total - parseFloat(plate.price) < 0) setTotal(0);
            else setTotal(total - parseFloat(plate.price));
          }
          item.qty--;
          item.totalPrice -= plate.price;
        }
      });
    }
  }

  useEffect(() => {
    getPlate();
  }, []);

  function renderProduct({ item: plate }) {
    return (
      <PlateWithOrderButtons
        plate={plate}
        onPressAdd={() => addToCart(plate)}
        onPressQuit={() => quitToCart(plate)}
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
        <Text style={styles.descriptionText}> MENU</Text>
        <View style={styles.lineBottom}></View>
      </View>

      <FlatList
        style={styles.productsList}
        contentContainerStyle={styles.productsListContainer}
        data={plates}
        renderItem={renderProduct}
      />
      <TouchableOpacity style={styles.cartButtonStyle} onPress={handleCart}>
        <Ionicons name="md-cart" size={40} />
      </TouchableOpacity>
      <View style={styles.countPlatesStyle}>
        <Text>{countPlates}</Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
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
    flex: 0.15,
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
    marginTop: 6,
    marginBottom: 6,
  },
});

export default MakeOrderScreen;
