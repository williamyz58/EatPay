import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  FlatList,
  View,
  ImageBackground,
  Text,
  RefreshControl,
} from "react-native";
import Plate from "../components/Plate";
const wait = (timeout) => {
  return new Promise((resolve) => setTimeout(resolve, timeout));
};
function MenuScreen({ navigation, route }) {
  const [isLoading, setLoading] = useState(true);
  const [plates, setPlates] = useState([]);
  const { restaurant } = route.params;
  const [refreshing, setRefreshing] = React.useState(false);

  const getPlate = async () => {
    try {
      const response = await fetch(
        "http://192.168.1.17:8080/plate/get/" + restaurant.id
      );
      const json = await response.json();
      setPlates(json);
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    getPlate();
    wait(800).then(() => setRefreshing(false));
  }, []);

  useEffect(() => {
    getPlate();
  }, []);

  function renderProduct({ item: plate }) {
    return <Plate plate={plate} />;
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
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        style={styles.productsList}
        contentContainerStyle={styles.productsListContainer}
        data={plates}
        renderItem={renderProduct}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  productsList: {
    backgroundColor: "#F9FBF0",
    flex: 1,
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

export default MenuScreen;
