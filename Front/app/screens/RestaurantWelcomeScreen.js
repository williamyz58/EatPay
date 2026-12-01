import React, { useEffect, useState } from "react";
import { Restaurant } from "../components/Restaurant";
import { StyleSheet, FlatList, Dimensions } from "react-native";

function RestaurantWelcomeScreen({ navigation }) {
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);

  const getRestaurants = async () => {
    try {
      const response = await fetch("http://192.168.1.17:8080/restaurant/get");
      const json = await response.json();
      setData(json);
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getRestaurants();
  }, []);

  function renderProduct({ item: restaurant }) {
    return (
      <Restaurant
        restaurant={restaurant}
        onPress={() => {
          navigation.navigate("RestaurantScreen", {
            restaurantId: restaurant.id,
          });
        }}
      />
    );
  }
  return (
    <FlatList
      style={styles.productsList}
      contentContainerStyle={styles.productsListContainer}
      data={data}
      renderItem={renderProduct}
    />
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
});

export default RestaurantWelcomeScreen;
