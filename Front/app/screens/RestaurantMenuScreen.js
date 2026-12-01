import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  FlatList,
  View,
  ImageBackground,
  Text,
  TouchableHighlight,
  RefreshControl,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Plate from "../components/Plate";
const wait = (timeout) => {
  return new Promise((resolve) => setTimeout(resolve, timeout));
};
function RestaurantMenuScreen({ navigation }) {
  const [plates, setPlates] = useState([]);
  const [restaurant, setRestaurant] = useState({});
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    getPlates();
    wait(800).then(() => setRefreshing(false));
  }, []);

  const getPlates = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem("@restaurant");
      setRestaurant(JSON.parse(jsonValue));

      const response = await fetch(
        "http://192.168.1.17:8080/plate/get/" + JSON.parse(jsonValue).id
      );
      const json = await response.json();
      setPlates(json);
    } catch (error) {
    } finally {
    }
  };

  useEffect(() => {
    getPlates();
  }, []);

  function renderProduct({ item: plate }) {
    return (
      <Plate
        plate={plate}
        onPress={() => {
          navigation.navigate("EditPlateScreen", {
            restaurant: restaurant,
            plate: plate,
          });
        }}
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
        <Text style={styles.descriptionText}> MENU</Text>
        <View style={styles.lineBottom}></View>
      </View>
      <View style={styles.flatListContainer}>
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
      <View style={styles.totalStyleContainer}>
        <TouchableHighlight
          style={styles.touchableButton}
          onPress={() => {
            navigation.navigate("AddPlateScreen", {
              restaurant: restaurant,
            });
          }}
        >
          <View style={styles.payButton}>
            <Text>ADD PLATE</Text>
          </View>
        </TouchableHighlight>
      </View>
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
  containerImage: {
    alignItems: "center",
    flex: 0.175,
    backgroundColor: "#F9FBF0",
  },
  container2: {
    flex: 0.12,
    alignItems: "center",
    backgroundColor: "#F9FBF0",
  },
  flatListContainer: {
    flex: 0.8,
  },
  totalStyleContainer: {
    flex: 0.1,
    justifyContent: "center",
    alignItems: "center",
    borderTopWidth: 0.5,
    borderTopColor: "#67C6F0",
  },

  tablePlatesContainer: {
    flex: 0.6,
    marginVertical: 5,
    borderBottomColor: "black",
    borderBottomWidth: 2,
    borderTopColor: "black",
    borderTopWidth: 2,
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

export default RestaurantMenuScreen;
