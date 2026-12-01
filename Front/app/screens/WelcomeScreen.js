import React, { useEffect, useState } from "react";
import { Restaurant } from "../components/Restaurant";
import { StyleSheet, FlatList, Dimensions, RefreshControl } from "react-native";
const wait = (timeout) => {
  return new Promise((resolve) => setTimeout(resolve, timeout));
};
function WelcomeScreen({ navigation }) {
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [refreshing, setRefreshing] = React.useState(false);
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
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    getRestaurants();
    wait(800).then(() => setRefreshing(false));
  }, []);
  useEffect(() => {
    getRestaurants();
  }, []);

  function renderProduct({ item: restaurant }) {
    return (
      <Restaurant
        restaurant={restaurant}
        onPress={() => {
          navigation.navigate("RestaurantScreen", {
            restaurant: restaurant,
          });
        }}
      />
    );
  }
  return (
    <FlatList
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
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

export default WelcomeScreen;
