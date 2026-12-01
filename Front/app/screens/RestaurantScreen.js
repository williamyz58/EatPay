import React from "react";

import {
  Image,
  Text,
  View,
  StyleSheet,
  TextInput,
  TouchableHighlight,
  ScrollView,
  ImageBackground,
} from "react-native";

function RestaurantScreen({ navigation, route }) {
  const { restaurant } = route.params;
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
        <Text style={styles.descriptionText}> {restaurant.description} </Text>
        <Text style={styles.directionText}> {restaurant.direction} </Text>
        <Text style={styles.phoneText}> {restaurant.phone} </Text>
        <View style={styles.lineBottom}></View>
        <TouchableHighlight
          style={styles.touchableMenu}
          onPress={() => {
            navigation.navigate("MenuScreen", {
              restaurant: restaurant,
            });
          }}
        >
          <View style={styles.MenuButton}>
            <Text>Menu</Text>
          </View>
        </TouchableHighlight>
        <TouchableHighlight
          style={styles.touchableTable}
          onPress={() => {
            navigation.navigate("JoinTableScreen", {
              restaurant: restaurant,
            });
          }}
        >
          <View style={styles.TableButton}>
            <Text>Table</Text>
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
    flex: 1.5,
    backgroundColor: "#F9FBF0",
  },
  container2: {
    flex: 5,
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
  descriptionText: {
    fontSize: 16,
    fontWeight: "normal",
    marginTop: 6,
  },
  directionText: {
    fontSize: 12,
    fontWeight: "normal",
  },
  phoneText: {
    fontSize: 12,
    fontWeight: "normal",
    marginBottom: 6,
  },
  touchableMenu: {
    marginVertical: 5,
    width: "97%",
    borderRadius: 20,
  },
  MenuButton: {
    height: 50,
    backgroundColor: "#C3D7DE",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
  },
  touchableTable: {
    marginVertical: 5,
    width: "97%",
    borderRadius: 20,
  },
  TableButton: {
    height: 50,
    backgroundColor: "#C9ECA4",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
  },
});

export default RestaurantScreen;
