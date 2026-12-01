import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  FlatList,
  View,
  ImageBackground,
  Text,
  TextInput,
  TouchableHighlight,
  Alert,
} from "react-native";
import { storeUser, storeRestaurant, storeTable } from "../storage/Storage";
import AsyncStorage from "@react-native-async-storage/async-storage";

function JoinTableScreen({ navigation, route }) {
  const { restaurant } = route.params;
  const [table, setTable] = useState(null);
  const [user, setUser] = useState({});
  const getUser = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem("@user");
      setUser(JSON.parse(jsonValue));
    } catch (e) {}
  };

  const getTable = async (tableId) => {
    try {
      const response = await fetch(
        "http://192.168.1.17:8080/table/get/" + tableId
      );
      const json = await response.json();
      storeTable(json);
    } catch (error) {
    } finally {
    }
  };
  const handleJoinTable = () => {
    if (!table) {
      Alert.alert("Please fill table number");
      return;
    }
    fetch(
      "http://192.168.1.17:8080/table/addUser/" +
        user.id +
        "/" +
        restaurant.id +
        "/" +
        table,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json;charset=UTF-8",
        },
      }
    )
      .then((response) => response.json())
      .then((responseJson) => {
        if (responseJson.status != "500") {
          storeUser(responseJson);
          storeRestaurant(restaurant);
          getTable(responseJson.table_id);

          navigation.navigate("Table");
        } else {
          Alert.alert("Please enter existent table");
        }
      })
      .catch((error) => {
        console.error(error);
      });
  };

  useEffect(() => {
    getUser();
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
        <Text style={styles.descriptionText}> JOIN TO TABLE</Text>
        <View style={styles.lineBottom}></View>
      </View>
      <View style={styles.textInputContainer}>
        <Text style={styles.text}>Enter the table number</Text>
        <TextInput
          style={styles.textInput}
          onChangeText={(table) => setTable(table)}
          placeholder="Ex: 42"
          placeholderTextColor="grey"
          textAlign="center"
        />
        <TouchableHighlight
          style={styles.touchableRegister}
          onPress={handleJoinTable}
        >
          <View style={styles.registerButton}>
            <Text>JOIN!</Text>
          </View>
        </TouchableHighlight>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  textInput: {
    padding: 10,
    marginTop: 5,
    borderBottomWidth: 1,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderBottomColor: "black",
    width: "25%",
  },
  textInputContainer: {
    alignItems: "center",
    flex: 1,
    marginHorizontal: 8,
  },
  text: {
    marginTop: 14,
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
  touchableRegister: {
    width: "35%",
    borderRadius: 20,
    marginTop: 20,
  },
  registerButton: {
    height: 35,
    backgroundColor: "#67C6F0",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
  },
});

export default JoinTableScreen;
