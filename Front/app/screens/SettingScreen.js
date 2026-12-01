import React, { useEffect, useState } from "react";
import { Restaurant } from "../components/Restaurant";

import {
  Image,
  Text,
  View,
  StyleSheet,
  TextInput,
  TouchableHighlight,
  ActivityIndicator,
  FlatList,
  SafeAreaView,
  Dimensions,
} from "react-native";
function SettingScreen() {
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const window = Dimensions.get("window");

  const getMovies = async () => {
    try {
      const response = await fetch("http://192.168.1.17:8080/restaurant/get");
      const json = await response.json();
      setData(json);
    } catch (error) {
      //console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getMovies();
  }, []);

  function renderProduct({ item: restaurant }) {
    return <Restaurant restaurant={restaurant} />;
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

export default SettingScreen;
